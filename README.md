# GW Skill Template Visualizer

**Live version:** https://org-cmprinho.github.io/gw-skill-template-visualizer/

Browse the Guild Wars skill templates in `data/` as skill bars, with icons, names, descriptions
(values computed for the build's attribute ranks), English/German toggle and wiki links.

> **Credit:** most of the templates in `data/` were copied from the **GW Teams & Builds** Discord
> server (server ID `993478828267679864`,
> [open in Discord](https://discord.com/channels/993478828267679864)). All credit for the builds
> goes to their authors there. The 7-hero teams in `team-7-heroes-pve/` come from the
> [Guild Wars Wiki](https://wiki.guildwars.com/wiki/User:Nae_Lussia_Taani/team_build),
> [PvXwiki](https://gwpvx.fandom.com/) and the [Guild Wars Legacy](https://guildwarslegacy.com/)
> forum; each team's notes link its source and name the author where there is one.

![Team view with skill bars, attribute ranks and descriptions](docs/screenshots/overview.png)

## Screenshots

**Skill tooltip:** hover any icon on the bar for the in-game style tooltip; values are computed for the build's attribute rank.

![Tooltip](docs/screenshots/tooltip.png)

**German:** one click switches names, descriptions, attributes and wiki links to German (guildwiki.de).

![German view](docs/screenshots/german.png)

**Search + bars view:** filter by build or skill name (here every build using *Psychic Instability*), and switch to compact skill bars.

![Search and bars view](docs/screenshots/search-bars.png)

**Original post:** each build shows its notes from `data/BUILD_INDEX.md`.

![Build notes](docs/screenshots/notes.png)

**Paste any code:** decode a template (or a `guildwars.magical.ch` link) that isn't in `data/`, shown here in concise mode.

![Pasted template](docs/screenshots/paste.png)

## Run

```bash
python3 app.py                 # opens http://127.0.0.1:8765 in your browser
python3 app.py --no-browser --port 9000
python3 app.py --data "/path/to/Guild Wars/Templates/Skills"   # any template folder
```

Python 3 only, no packages needed. The template tree is read live, so new `.txt` files show up on reload.
With [uv](https://docs.astral.sh/uv/) (e.g. `winget install astral-sh.uv`), `uv run app.py` works the
same and fetches a Python if you don't have one.

**In the UI**
- Sidebar: channels → builds. `↑`/`↓` or `j`/`k` steps through builds, `/` focuses the filter.
- **Type / Player / Content** narrow the sidebar using `data/meta.json`: e.g. hero teams that fit a Monk
  player (teams marked "any build", or "caster" for caster professions, count too), Domain of Anguish
  teams, or "No mercenaries / Zei Ri / consumables". The choice is remembered.
- Filter matches folder names, file names, codes, skill names (EN + DE), tags and titles, e.g. `Psychic Instability`.
- Paste any code (or a `guildwars.magical.ch/...` link) into the top box to view it.
- **EN/DE** switches all texts. Skills without a German page fall back to English (marked `EN`).
- **Full / Concise / Bars** switches between full descriptions, concise descriptions, and skill bars only.
- Hover a skill icon for its tooltip; click the icon or the name to open the wiki (in the current
  language), the small `DE ↗` / `EN ↗` link opens the other wiki.
- Green numbers are computed for the build's attribute rank (hover them for the 0...15 range).
  Skills that scale with a title track (Sunspear, Asura, Kurzick/Luxon…) show the range.
- Under the build's name: player, content, requirements and tags from `data/meta.json`, plus source and author
  where known.
- "Original post / notes" shows the matching section from `data/BUILD_INDEX.md`.
- "GWToolbox: hero team" turns the folder into a hero team for [GWToolbox](https://www.gwtoolbox.com/) (see below).

## GWToolbox

[GWToolbox](https://www.gwtoolbox.com/) 8.34 or newer can use these templates in two windows:

**Hero Builds** (adds your heroes and loads every build with one click). Open a team folder and
expand **GWToolbox: hero team**:

- Slot 01 is you; every other slot gets a free hero of the build's profession. Pick a different
  variant (`a`/`b`, `B-05`…), hero or behaviour per slot, or untick slots (at most 8: you + 7 heroes).
  A greyed-out checkbox means that slot doesn't fit next to the ticked ones: untick another slot first.
- **Your heroes** (in the export dialog): untick heroes you haven't unlocked, and set the profession
  of Razah and your mercenary heroes. Slots with no free hero are left out.
- **Add N teams that fit your heroes** (in the export dialog) adds every team in one go where each
  slot gets one of your heroes, with at least 3 heroes, builds of at least two professions and at most
  8 slots. It follows the sidebar filter, so type e.g. `DOA` first to add only those.
- **Add to export list**, then **GWToolbox → Update herobuilds.json…** and pick
  `Documents\GWToolboxpp\<PC name>\configs\default\herobuilds.json`. Safest with Guild Wars closed:
  GWToolbox writes its own hero list to that file whenever it saves its settings or the Hero Builds
  window closes, which would undo the update. If the game keeps running, keep Hero Builds closed and
  open it right after updating (opening it reads the file). Teams with the same name and group are
  replaced; everything else in the file stays. Chrome and Edge write the file in place; Firefox and
  Safari download the updated file to save over the original. **Download new herobuilds.json** makes
  a file with only the listed teams: saved over the original, it replaces all your saved hero teams.
- The export list, slot choices and **Your heroes** are kept in this browser, separately for the local
  app and the GitHub Pages site.
- **Copy chat link** copies a `[TB;…]` link, the same kind GWToolbox's own Copy button makes (shown
  when the link fits GW's 120-character chat box, which every team in `data/` does). Paste
  it into any chat in game: anyone with GWToolbox (you included) can click it, then **Load All**
  loads the team in an outpost and **Add to My Builds** saves it to Hero Builds. The link format
  leaves out PvE-only skills on heroes and skills without a profession (e.g. Signet of Capture); the
  panel lists them, and `herobuilds.json` keeps them. The link stores skills by their position in a
  list GWToolbox builds from the game's skill table; this app rebuilds that list from wiki data and
  was checked against a real GWToolbox link. A few title skills (Ursan/Volfen/Raven Blessing and the
  Asura, Ebon Vanguard and Deldrimor skills above ID 2415) are a best guess on your own bar, and the
  panel flags them.
- Small teams (3–4 builds) also get a **Copy /heroteam command** that loads the team once without
  touching any file. Bigger teams don't fit GW's 120-character chat box.

**Loading a team in game**

1. Go to an outpost (GWToolbox only swaps heroes there).
2. Open **Hero Builds**: Toolbox → Hero Builds, or type `/show herobuilds`. Teams are grouped by channel.
3. Click **Load** next to the team, or type `/heroteam <team name>` in chat. GWToolbox kicks your
   current heroes, adds the team's heroes with their builds and behaviour, and loads your own build
   if the team has a player slot.

`/heroteam` loads the first team whose name starts with what you typed. The panel's guide shows the
exact command for each team: a few names get their first letter in the other case or a leading `!`
so GWToolbox doesn't read them as a code, and if another team's name starts the same way the panel
tells you to use **Load** instead.

For a small team you can paste the copied `/heroteam …` command into chat instead. Your own bar only
loads if your primary profession matches the player slot. Heroes only get skills your account has
unlocked, and Razah or mercenary heroes need the profession you set under **Your heroes**.

**Builds** (send a team to party chat, load a build onto yourself). GWToolbox imports every folder in
`Documents\Guild Wars\Templates\Skills\GWToolbox\Builds\` as a team build. Copy **team folders**
(e.g. `Team DOA Double Melee`) straight into it, not the channel folders. GWToolbox rewrites that
folder to match its list whenever it saves (a team deleted there disappears from the folder too), so
keep the originals elsewhere.

## Data layout

```
data/
  Skills/<channel>/<build>/<slot> [a/b/c] <Prim-Sec> [note].txt   templates (copy channel folders into the game)
  BUILD_INDEX.md   notes per build ("## <channel>" / "### <build>")
  meta.json        type, player, content, requirements, tags, source per build (sidebar filters)
  README.md        installation, naming conventions, metadata fields, recommended picks
```

Channels are grouped by name prefix: `<profession>-builds` (player builds), `hero-builds` (hero bars),
`team-hero-*` / `team-*` (hero teams), `elite-<area>-*` (DoA, Deep, Urgoz, SoO) and `team-7-heroes-pve`
(curated 7-hero teams). Details in [`data/README.md`](data/README.md).

## Checking the data

`tools/check_data.py` validates `data/` (Python 3 only, no packages). Run it before committing new or
renamed builds; `.github/workflows/check-data.yml` runs it on every pull request, and the Pages build
runs it before deploying.

```bash
python3 tools/check_data.py          # list warnings + errors, exit 1 on errors
python3 tools/check_data.py -q       # errors only (warnings counted)
python3 tools/check_data.py --strict # warnings fail too
```

**Errors** (block the merge / deploy):
- a `.txt` without a template code, or a code that doesn't decode (same decoder as the web UI);
- a template that isn't at `Skills/<channel>/<build>/<file>.txt` (the game's Load dialog and
  GWToolbox expect exactly that depth);
- names Windows can't store (`<>:"\|?*`, trailing dot or space), names that differ only in case,
  build folder names over 64 chars, paths over 180 chars below `Skills/`;
- notes: every build folder needs a `## <channel>` / `### <build>` heading in a `.md` under `data/`,
  every such heading needs a folder, and no two folders or headings may share a note key. Keys are
  compared the way the app matches them: lowercase, only ASCII letters and digits;
- hero slots (`02`–`08`) in `team-7-heroes-pve` with PvE-only skills (title skills like Seed of Life,
  Selfless Spirit, "I Am Unstoppable!", or skills like Heroic Refrain): heroes can't equip them. In other
  `team-hero-*` channels this is a warning, and versions "for 8 players" are skipped (those slots are people);
- metadata: every build folder needs an entry in `data/meta.json` and every entry a folder; fields and
  values must follow `data/README.md`, "Metadata".

**Warnings** (clean-up candidates, see issue #6): PvE-only skills in hero slots outside `team-7-heroes-pve`, non-ASCII names, identical build folders, extra
code-like strings in a file, file names that don't follow `<slot> [a/b/c] <Prim-Sec> [note]` (section
prefixes like `B-05` and `x` extras are fine, GWToolbox export reads them).

Adding, renaming or syncing builds is described in [CONTRIBUTING.md](CONTRIBUTING.md).

## GitHub Pages

`.github/workflows/pages.yml` deploys on every push to `main`: it runs `tools/check_data.py`, then
`python3 app.py --export _site`, which writes a static copy (UI, `resources/`, and a
`templates.json` index of `data/`), and publishes that to GitHub Pages. To check a build locally:

```bash
python3 app.py --export _site && python3 -m http.server -d _site
```

## Resources

`resources/skills.json` + `resources/icons/` were scraped from
[wiki.guildwars.com](https://wiki.guildwars.com) (skill IDs, English texts, stats, icons) and
[guildwiki.de](https://www.guildwiki.de) (German texts, joined via the `{{en|…}}` link on each page).
To refresh them:

```bash
rm -rf tools/.cache            # optional, forces a fresh wiki dump
python3 tools/fetch_wikis.py   # raw wikitext of all skill pages → tools/.cache/
python3 tools/build_resources.py   # → resources/skills.json, downloads missing icons
```

Wiki content is © the respective wiki contributors (GWW: CC BY-NC-SA 2.5); Guild Wars assets © ArenaNet.
