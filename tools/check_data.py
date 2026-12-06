#!/usr/bin/env python3
"""Validate the template tree under data/ (see issue #6, Phase 1.1).

    python3 tools/check_data.py              # checks ./data, exit 1 on errors
    python3 tools/check_data.py --data DIR   # any template folder
    python3 tools/check_data.py --strict     # warnings count as errors

Errors are things that break the app, the GWToolbox export or copying the folders into the
game's Templates/Skills folder. Warnings are clean-up candidates tracked in issue #6.
Python 3 only, no packages needed.
"""
import argparse
import json
import re
import sys
from collections import defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))
from app import CODE_RE, norm  # noqa: E402  (same code detection and note keys as the app)

B64 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/"
WIN_ILLEGAL = re.compile(r'[<>:"\\|?*\x00-\x1f]')
# "<slot> [a/b/c] <Prim-Sec> [note]", optional section prefix ("B-05") or extra marker ("x1");
# web/toolbox.js parses the same prefix. Prof is a short code (Mo, Rt, …), X = any, Pi = player choice.
FILE_RE = re.compile(r"^(?:[A-Z]-)?x?\d{1,2}(?: [a-z])? [A-Z][a-z]?-[A-Z][a-z]?\b")
MAX_REL_PATH = 180  # chars below the Skills/ root; leaves room for long Documents/OneDrive prefixes (Windows MAX_PATH 260)
MAX_BUILD_NAME = 64
# data/meta.json vocabulary (documented in data/README.md, "Metadata").
META_ENUMS = {
    "kind": {"team", "player", "hero-builds", "elite"},
    "player": {"W", "R", "Mo", "N", "Me", "E", "A", "Rt", "P", "D", "any", "melee", "caster"},
    "content": {"general-hm", "nm", "woc", "doa", "uw", "fow", "urgoz", "deep", "soo", "vanquish"},
    "needs": {"mercenaries", "zei-ri", "razah", "pets", "consumables"},
}
META_FIELDS = {"kind", "player", "content", "needs", "tags", "title", "source", "author"}
META_OPTIONAL = {"player_bars"}  # file-name prefixes of player bars in a hero team, e.g. ["C-", "08"]
TAG_RE = re.compile(r"^[a-z0-9]+(?:-[a-z0-9]+)*$")


def load_pve_only():
    """Skill ids heroes can't equip: title-track skills ("… rank") and other PvE-only skills."""
    import json as _json
    f = ROOT / "resources" / "skills.json"
    try:
        skills = _json.loads(f.read_text(encoding="utf-8"))["skills"]
    except (OSError, ValueError, KeyError):
        return {}
    return {int(i): v["name"] for i, v in skills.items()
            if (v.get("attr") or "").endswith(" rank") or "PvE" in (v.get("desc") or "")}


# Hero slots: 02-08 (with optional a/b/c and section prefix), not 01 (player) and not x extras.
HERO_SLOT_RE = re.compile(r"^(?:[A-Z]-)?(0[2-8])(?: [a-z])? ")
HERO_CHANNELS = re.compile(r"^(team-7-heroes-pve|team-hero-)")
CURATED_CHANNEL = "team-7-heroes-pve"
EIGHT_PLAYERS_RE = re.compile(r"8[- ]players", re.I)  # versions for 8 human players: slots 02-08 aren't heroes


def decode(code):
    """Same algorithm as decodeTemplate() in web/app.js; raises ValueError on a bad code."""
    code = re.sub(r"^https?://[^/]+/", "", code.strip(), flags=re.I)
    code = "".join(c for c in code if c in B64)
    bits = []
    for c in code:
        v = B64.index(c)
        bits += [(v >> i) & 1 for i in range(6)]
    pos = 0

    def read(n):
        nonlocal pos
        if pos + n > len(bits):
            raise ValueError("template too short")
        v = sum(bits[pos + i] << i for i in range(n))
        pos += n
        return v

    if read(4) == 14:
        read(4)
    else:
        pos = 0
    pl = read(2) * 2 + 4
    primary, secondary = read(pl), read(pl)
    n_attr, al = read(4), read(4) + 4
    for _ in range(n_attr):
        read(al), read(4)
    sl = read(4) + 8
    skills = [read(sl) for _ in range(8)]
    if primary > 10 or secondary > 10:
        raise ValueError("bad profession")
    return skills


def note_keys(data_dir):
    """(channel, build) heading pairs per .md file, mirroring app.read_notes."""
    keys = defaultdict(list)  # normalized key -> [(md file, line, raw heading)]
    for md in sorted(data_dir.rglob("*.md")):
        channel = None
        for i, line in enumerate(md.read_text(encoding="utf-8", errors="replace").splitlines(), 1):
            if line.startswith("## "):
                channel = line[3:].strip()
            elif line.startswith("### ") and channel is not None:
                title = line[4:].strip()
                keys[norm(channel) + "/" + norm(title)].append((md.relative_to(data_dir).as_posix(), i, f"{channel} / {title}"))
    return keys


def check(data_dir):
    errors, warnings = [], []
    err = lambda msg: errors.append(msg)  # noqa: E731
    warn = lambda msg: warnings.append(msg)  # noqa: E731

    txts = sorted(data_dir.rglob("*.txt"))
    if not txts:
        err(f"no .txt templates under {data_dir}")
        return errors, warnings, 0, 0
    # The template root is the folder that holds the channel folders (data/Skills in this repo).
    roots = {p.relative_to(data_dir).parts[0] for p in txts}
    skills_root = data_dir / "Skills" if roots == {"Skills"} else data_dir

    pve_only = load_pve_only()
    try:
        _meta = json.loads((data_dir / "meta.json").read_text(encoding="utf-8"))
    except (OSError, ValueError):
        _meta = {}
    player_bars = {k: tuple(v.get("player_bars", [])) for k, v in _meta.items() if isinstance(v, dict)}
    builds = defaultdict(list)  # build folder -> files
    first_code = {}  # file -> first code-like string
    for f in txts:
        rel = f.relative_to(skills_root)
        if len(rel.parts) != 3:
            err(f"{rel}: expected <channel>/<build>/<file>.txt (depth 2), got depth {len(rel.parts) - 1}")
            continue
        builds[f.parent].append(f)
        if len(rel.as_posix()) > MAX_REL_PATH:
            err(f"{rel}: path is {len(rel.as_posix())} chars, max {MAX_REL_PATH}")
        raw = f.read_text(encoding="utf-8-sig", errors="replace")
        codes = CODE_RE.findall(raw)
        first_code[f] = codes[0] if codes else ""
        if not codes:
            err(f"{rel}: no template code")
        else:
            try:
                decode(codes[0])
            except (ValueError, IndexError) as e:
                err(f"{rel}: undecodable code {codes[0]!r} ({e})")
            if len(codes) > 1:
                warn(f"{rel}: {len(codes)} code-like strings, the app uses the first")
        # Heroes can't equip PvE-only skills: an error in the curated channel, a warning in other hero teams
        # (some Discord posts are written for 8 human players and only reuse the slot numbering).
        if (codes and HERO_SLOT_RE.match(f.name) and HERO_CHANNELS.match(rel.parts[0])
                and not EIGHT_PLAYERS_RE.search(rel.parts[1])
                and not f.name.startswith(player_bars.get(f"{rel.parts[0]}/{rel.parts[1]}", ()))):
            try:
                bad = [pve_only[i] for i in decode(codes[0]) if i in pve_only]
            except (ValueError, IndexError):
                bad = []
            if bad:
                (err if rel.parts[0] == CURATED_CHANNEL else warn)(
                    f"{rel}: hero slot has PvE-only skills heroes can't equip: {', '.join(bad)}")
        if not FILE_RE.match(f.stem):
            warn(f"{rel}: file name doesn't match '<slot> [a/b/c] <Prim-Sec> [note]'")

    # Names: Windows-safe, case-insensitively unique per folder, length limits.
    for parent in {skills_root, *{b.parent for b in builds}, *builds}:
        seen = defaultdict(list)
        for child in parent.iterdir():
            if child.name.startswith("."):
                continue
            seen[child.name.casefold()].append(child.name)
            rel = child.relative_to(skills_root)
            if WIN_ILLEGAL.search(child.name):
                err(f"{rel}: name has a character Windows can't store")
            if child.name != child.name.rstrip(" ."):
                err(f"{rel}: name ends with a dot or space (Windows drops it)")
            if not child.name.isascii():
                warn(f"{rel}: non-ASCII name (note keys strip these characters)")
        for names in seen.values():
            if len(names) > 1:
                err(f"{parent.relative_to(skills_root)}: names differ only in case: {names}")
    for b in builds:
        if len(b.name) > MAX_BUILD_NAME:
            err(f"{b.relative_to(skills_root)}: build folder name is {len(b.name)} chars, max {MAX_BUILD_NAME}")

    # Notes: every build folder has a heading, every heading has a folder, keys are unique.
    folder_keys = defaultdict(list)
    for b in builds:
        folder_keys[norm(b.parent.name) + "/" + norm(b.name)].append(b.relative_to(skills_root).as_posix())
    for key, paths in folder_keys.items():
        if len(paths) > 1:
            err(f"build folders share the note key {key!r}: {paths}")
    headings = note_keys(data_dir)
    for key, where in headings.items():
        if len(where) > 1:
            err(f"note heading used {len(where)}x (last one wins in the app): " + "; ".join(f"{m}:{n} {h}" for m, n, h in where))
        if key not in folder_keys:
            m, n, h = where[0]
            err(f"{m}:{n}: note heading '{h}' has no build folder")
    for key, paths in folder_keys.items():
        if key not in headings:
            err(f"{paths[0]}: no note heading in any .md under {data_dir.name}/")

    # data/meta.json: one entry per build folder, keyed "<channel>/<build>".
    meta_file = data_dir / "meta.json"
    if meta_file.exists():
        try:
            meta = json.loads(meta_file.read_text(encoding="utf-8"))
        except ValueError as e:
            err(f"meta.json: invalid JSON ({e})")
            meta = {}
        build_keys = {b.relative_to(skills_root).as_posix() for b in builds}
        for key in sorted(build_keys - set(meta)):
            err(f"{key}: no entry in meta.json")
        for key in sorted(set(meta) - build_keys):
            err(f"meta.json: entry {key!r} has no build folder")
        for key, m in meta.items():
            if not isinstance(m, dict):
                err(f"meta.json: {key!r} is not an object")
                continue
            if not META_FIELDS <= set(m) <= META_FIELDS | META_OPTIONAL:
                missing, extra = META_FIELDS - set(m), set(m) - META_FIELDS - META_OPTIONAL
                err(f"meta.json: {key!r} fields: missing {sorted(missing)}, unknown {sorted(extra)}")
            if m.get("kind") not in META_ENUMS["kind"]:
                err(f"meta.json: {key!r} kind {m.get('kind')!r} not in {sorted(META_ENUMS['kind'])}")
            for field in ("player", "content", "needs"):
                v = m.get(field)
                if not isinstance(v, list) or any(x not in META_ENUMS[field] for x in v):
                    err(f"meta.json: {key!r} {field} {v!r}: allowed {sorted(META_ENUMS[field])}")
            tags = m.get("tags")
            if not isinstance(tags, list) or any(not isinstance(t, str) or not TAG_RE.match(t) for t in tags):
                err(f"meta.json: {key!r} tags must be lowercase-hyphen strings, got {tags!r}")
            for field in ("title", "author"):
                if m.get(field) is not None and not (isinstance(m[field], str) and m[field].strip()):
                    err(f"meta.json: {key!r} {field} must be a non-empty string or null")
            pb = m.get("player_bars", [])
            if not isinstance(pb, list) or any(not isinstance(x, str) or not x for x in pb):
                err(f"meta.json: {key!r} player_bars must be a list of file-name prefixes")
            src = m.get("source")
            if src is not None and not (isinstance(src, str) and re.match(r"^https?://\S+$", src)):
                err(f"meta.json: {key!r} source must be an http(s) URL or null")
    else:
        warn("no data/meta.json")

    # Identical build folders (same codes in the same slots).
    sig = defaultdict(list)
    for b, files in builds.items():
        sig[tuple(sorted(first_code[f] for f in files))].append(b.relative_to(skills_root).as_posix())
    for paths in sig.values():
        if len(paths) > 1:
            warn("identical build folders: " + " = ".join(paths))

    return errors, warnings, len(txts), len(builds)


def main():
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("--data", type=Path, default=ROOT / "data", help="data folder (default: ./data)")
    ap.add_argument("--strict", action="store_true", help="treat warnings as errors")
    ap.add_argument("-q", "--quiet", action="store_true", help="don't list warnings, only count them")
    args = ap.parse_args()
    result = check(args.data.resolve())
    errors, warnings = result[0], result[1]
    if not args.quiet:
        for w in warnings:
            print(f"warning: {w}")
    for e in errors:
        print(f"error: {e}")
    print(f"{result[2]} templates in {result[3]} build folders: {len(errors)} error(s), {len(warnings)} warning(s)")
    sys.exit(1 if errors or (args.strict and warnings) else 0)


if __name__ == "__main__":
    main()
