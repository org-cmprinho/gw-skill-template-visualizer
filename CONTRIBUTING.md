# Contributing to the template data

Everything players see comes from `data/`:

```
data/
  Skills/<channel>/<build>/<slot> [a/b/c] <Prim-Sec> [note].txt   one template code per file
  BUILD_INDEX.md      notes: "## <channel>" / "### <build>" headings, matched to the folders
  README.md           installation, naming conventions, recommended picks
  renames.json        old → new folder names (see "Renaming channels or builds")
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

Notes, README references, old `#links` and players' saved GWToolbox settings are keyed by the folder path,
so a rename always has four parts, in one commit with no other changes:

1. Rename the folder with `git mv` (for a case-only rename go through a temporary name:
   `git mv a tmp && git mv tmp A`).
2. Rename the matching `## <channel>` / `### <build>` heading in `data/BUILD_INDEX.md`. If a build moves to
   another channel, move its whole note section under the new `## <channel>` heading.
3. Update folder references in `data/README.md` and `README.md`.
4. Add the rename to `data/renames.json`:
   ```json
   {
     "channels": {"teams-doa-reg": "elite-doa-reg"},
     "builds": {"teams-doa-reg/Long cut-off title": "elite-doa-reg/Team DoA short title"}
   }
   ```
   Build entries name the old channel on the left and the channel *after* channel renames on the right.

Then run `python3 tools/check_data.py`: it reports folders without a note, notes without a folder and
map entries that aren't applied or point to a missing folder.

Keep every entry in `renames.json` forever. The web UI reads it from `templates.json` and moves old
`#links` and saved GWToolbox export lists and slot settings to the new path. If a folder is renamed
again, update the right-hand side of its existing entry too.

Tell players in the PR description which channels were renamed: copying new folders next to old ones
shows both in the game's Load dialog, so they should delete the old channel folders first. GWToolbox users
should re-export their team list.

## Syncing a new Discord export

There's no importer yet. Manual procedure:

1. Extract the new export into a scratch folder.
2. Rename its folders with the entries in `data/renames.json`, so folder names line up with this
   repository.
3. Diff the scratch folder against `data/Skills` and `data/BUILD_INDEX.md`; take new and changed builds
   over, keep curated edits made here.
4. Run `python3 tools/check_data.py`.

## Checks

`python3 tools/check_data.py` (see the main README, "Checking the data") runs on every pull request and
before each GitHub Pages deploy. Errors block the merge; warnings list clean-up candidates.
