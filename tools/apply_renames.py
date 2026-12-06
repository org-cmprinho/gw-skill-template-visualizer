#!/usr/bin/env python3
"""Apply data/renames.json to the template tree (issue #6, Phase 1.2).

    python3 tools/apply_renames.py            # dry run: print what would change
    python3 tools/apply_renames.py --apply    # move folders (git mv) and rewrite references

renames.json maps names below data/Skills:
    "channels": {"old-channel": "new-channel"}
    "builds":   {"old-channel/old-build": "new-channel/new-build"}

For every entry that still exists under its old name, --apply
  * moves the folder with `git mv` (plain rename outside a git checkout),
  * rewrites the matching `## <channel>` / `### <build>` headings in every .md under data/,
    so notes stay attached (app.py matches them by normalized name),
  * rewrites folder references in data/README.md and README.md (`old-channel/`, `old-channel/old-build`).
Entries whose old folder is already gone and whose new folder exists count as done, so the
map can (and should) stay in place forever: the web UI uses it to migrate old #links and
saved GWToolbox settings. Run tools/check_data.py afterwards.
"""
import argparse
import json
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "data"
SKILLS = DATA / "Skills"
REF_FILES = [DATA / "README.md", ROOT / "README.md"]


def load_map(path):
    m = json.loads(path.read_text(encoding="utf-8"))
    channels, builds = m.get("channels", {}), m.get("builds", {})
    for old, new in builds.items():
        if old.count("/") != 1 or new.count("/") != 1:
            sys.exit(f"renames.json: build entries must be 'channel/build': {old!r} -> {new!r}")
    for old, new in channels.items():
        if "/" in old or "/" in new:
            sys.exit(f"renames.json: channel entries must be plain names: {old!r} -> {new!r}")
    return channels, builds


def move(src, dst, apply):
    if not apply:
        return
    dst.parent.mkdir(parents=True, exist_ok=True)
    tmp = src.with_name(src.name + ".__renaming__")
    # git mv inside a work tree (keeps history), a plain rename elsewhere (e.g. a scratch export).
    top = subprocess.run(["git", "-C", str(src.parent), "rev-parse", "--show-toplevel"], capture_output=True, text=True)
    if top.returncode == 0:
        # Two steps, so a case-only rename also works on case-insensitive file systems.
        subprocess.run(["git", "-C", top.stdout.strip(), "mv", str(src), str(tmp)], check=True)
        subprocess.run(["git", "-C", top.stdout.strip(), "mv", str(tmp), str(dst)], check=True)
    else:
        src.rename(tmp)
        tmp.rename(dst)


def rewrite_headings(md_text, channel_map, build_map):
    """Rename '## channel' and '### build' headings; build_map keys are (old_channel, old_build)."""
    out, channel, new_channel = [], None, None
    for line in md_text.splitlines(keepends=True):
        body = line.rstrip("\r\n")
        eol = line[len(body):]
        if body.startswith("## "):
            channel = body[3:].strip()
            new_channel = channel_map.get(channel, channel)
            line = f"## {new_channel}{eol}" if new_channel != channel else line
        elif body.startswith("### ") and channel is not None:
            build = body[4:].strip()
            target = build_map.get((channel, build))
            if target:
                tgt_channel, tgt_build = target
                if tgt_channel != new_channel:
                    # Moved to another channel: the heading has to move too, which needs a human.
                    raise SystemExit(f"note '### {build}' under '## {channel}' moves to channel {tgt_channel!r}; "
                                     "move that section in the .md by hand, then rerun")
                line = f"### {tgt_build}{eol}"
        out.append(line)
    return "".join(out)


def main():
    global DATA, SKILLS, REF_FILES
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("--apply", action="store_true", help="make the changes (default: dry run)")
    ap.add_argument("--map", type=Path, default=DATA / "renames.json")
    ap.add_argument("--data", type=Path, default=DATA,
                    help="data folder to rename in (default: ./data); e.g. a scratch copy of a new Discord export")
    args = ap.parse_args()
    if args.data.resolve() != DATA:
        DATA = args.data.resolve()
        SKILLS = DATA / "Skills" if (DATA / "Skills").is_dir() else DATA
        REF_FILES = [DATA / "README.md"]
    channels, builds = load_map(args.map)
    todo_channels, todo_builds = {}, {}

    for old, new in channels.items():
        src, dst = SKILLS / old, SKILLS / new
        if src.is_dir() and src.resolve() != dst.resolve() and dst.exists() and old.casefold() != new.casefold():
            sys.exit(f"channel {old!r} -> {new!r}: target already exists")
        if src.is_dir() and old != new:
            todo_channels[old] = new
        elif not dst.is_dir():
            print(f"warning: channel {old!r} -> {new!r}: neither folder exists")

    for old, new in builds.items():
        oc, ob = old.split("/")
        nc, nb = new.split("/")
        # Build entries name the old channel on the left and the channel *after* channel renames on the right.
        src, dst = SKILLS / oc / ob, SKILLS / nc / nb
        if src.is_dir() and old != new:
            todo_builds[(oc, ob)] = (nc, nb)
        elif not dst.is_dir():
            print(f"warning: build {old!r} -> {new!r}: neither folder exists")

    if not todo_channels and not todo_builds:
        print("nothing to do: every rename in the map is already applied")
        return

    # Check the note headings before touching anything (a build moving to another channel needs a hand edit).
    mds = {md: md.read_text(encoding="utf-8") for md in sorted(DATA.rglob("*.md"))}
    new_mds = {md: rewrite_headings(text, todo_channels, todo_builds) for md, text in mds.items()}

    verb = "rename" if args.apply else "would rename"
    # Channels first, then builds inside the (possibly renamed) channel folders.
    for old, new in todo_channels.items():
        print(f"{verb} channel {old}  ->  {new}")
        move(SKILLS / old, SKILLS / new, args.apply)
    for (oc, ob), (nc, nb) in todo_builds.items():
        src = SKILLS / (todo_channels.get(oc, oc) if args.apply else oc) / ob
        dst = SKILLS / nc / nb
        if args.apply and dst.exists() and src.name.casefold() != dst.name.casefold():
            sys.exit(f"build {oc}/{ob} -> {nc}/{nb}: target already exists")
        print(f"{verb} build   {oc}/{ob}  ->  {nc}/{nb}")
        move(src, dst, args.apply)

    for md, text in mds.items():
        new_text = new_mds[md]
        if new_text != text:
            print(f"{'update' if args.apply else 'would update'} headings in {md}")
            if args.apply:
                md.write_text(new_text, encoding="utf-8")

    # Folder references in prose (`channel/` or `channel/build`), longest names first.
    pairs = [(f"{oc}/{ob}", f"{nc}/{nb}") for (oc, ob), (nc, nb) in todo_builds.items()]
    pairs += [(f"{old}/", f"{new}/") for old, new in todo_channels.items()]
    pairs.sort(key=lambda p: -len(p[0]))
    for f in REF_FILES:
        if not f.exists():
            continue
        text = f.read_text(encoding="utf-8")
        new_text = text
        for old, new in pairs:
            new_text = re.sub(r"(?<![\w-])" + re.escape(old), new.replace("\\", "\\\\"), new_text)
        if new_text != text:
            print(f"{'update' if args.apply else 'would update'} references in {f}")
            if args.apply:
                f.write_text(new_text, encoding="utf-8")

    if args.apply:
        print("done. Now run: python3 tools/check_data.py")
    else:
        print("dry run. Rerun with --apply to make these changes.")


if __name__ == "__main__":
    main()
