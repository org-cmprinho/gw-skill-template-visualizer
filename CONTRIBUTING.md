# Contributing to the template data

Everything players see comes from `data/`:

```
data/
  Skills/<channel>/<build>/<slot> [a/b/c] <Prim-Sec> [note].txt   one template code per file
  BUILD_INDEX.md      notes: "## <channel>" / "### <build>" headings, matched to the folders
  README.md           installation, naming conventions, recommended picks
```

Channel folders mirror the *GW Teams & Builds* Discord channels and can be copied 1:1 into the game's
`Documents/Guild Wars/Templates/Skills/` folder, so keep exactly two folder levels. File-name rules
(slot `01` = player, `02`–`08` = heroes, `a`/`b`/`c` alternatives, `B-05` sections, `x1` extras) are in
[`data/README.md`](data/README.md). The plan for the structure is tracked in issue #6.

## Adding a build or team

1. Create `data/Skills/<channel>/<build>/` and one `.txt` per slot containing only the template code.
2. Add a note to `data/BUILD_INDEX.md`: a `### <build>` heading under the `## <channel>` heading,
   followed by the original post or your notes (source, author, usage).
3. Run `python3 tools/check_data.py` and fix every error.

## Renaming channels or builds

Notes and README references are keyed by the folder name, so a rename has three parts, in one commit with
no other changes:

1. Rename the folder with `git mv` (for a case-only rename go through a temporary name:
   `git mv a tmp && git mv tmp A`).
2. Rename the matching `## <channel>` / `### <build>` heading in `data/BUILD_INDEX.md` and the key in
   `data/meta.json`. If a build moves to another channel, move its whole note section under the new
   `## <channel>` heading.
3. Update folder references in `data/README.md` and `README.md`.

Then run `python3 tools/check_data.py`: it reports folders without a note or metadata entry, and notes or
metadata entries without a folder.

Renames break old `#links` to that folder and GWToolbox export lists saved in the browser, and players
who copied the channel folders into the game end up with both names in the Load dialog. List renamed
folders in the PR description so they can be mentioned in the release note.

## Syncing a new Discord export

There's no importer yet. Manual procedure:

1. Extract the new export into a scratch folder.
2. Rename its folders to the names used here (compare channel by channel; old Discord names of renamed
   folders are listed in the PR that renamed them, e.g. #9).
3. Diff the scratch folder against `data/Skills` and `data/BUILD_INDEX.md`; take new and changed builds
   over, keep curated edits made here.
4. Run `python3 tools/check_data.py`.

## Checks

`python3 tools/check_data.py` (see the main README, "Checking the data") runs on every pull request and
before each GitHub Pages deploy. Errors block the merge; warnings list clean-up candidates.
