# Contributing to the template data

Everything players see comes from `data/`:

```
data/
  Skills/<channel>/<build>/<slot> [a/b/c] <Prim-Sec> [note].txt   one template code per file
  BUILD_INDEX.md      notes: "## <channel>" / "### <build>" headings, matched to the folders
  README.md           installation, naming conventions, recommended picks
  renames.json        old → new folder names (see "Renaming")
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

Never rename folders by hand: notes, README references, old `#links` and players' saved GWToolbox
settings are keyed by the folder path.

1. Add the rename to `data/renames.json`:
   ```json
   {
     "channels": {"teams-doa-reg": "elite-doa-reg"},
     "builds": {"teams-doa-reg/Long cut-off title": "elite-doa-reg/Team DoA short title"}
   }
   ```
   Build entries name the old channel on the left and the channel *after* channel renames on the right.
   Moving a build to a different channel also needs its note section moved by hand; the tool stops and
   says so.
2. Preview with `python3 tools/apply_renames.py`, then run `python3 tools/apply_renames.py --apply`.
   It renames the folders with `git mv` and rewrites the matching note headings and folder references in
   `data/README.md` and `README.md` in the same step.
3. Run `python3 tools/check_data.py`.
4. Commit renames on their own (no content edits in the same commit), so git keeps the history.

Keep every entry in `renames.json` forever. The web UI reads it from `templates.json` and moves old
`#links` and saved GWToolbox export lists and slot settings to the new path. If a folder is renamed
again, update the right-hand side of its existing entry too; `check_data.py` reports entries whose target
no longer exists.

Tell players in the PR description which channels were renamed: copying new folders next to old ones
shows both in the game's Load dialog, so they should delete the old channel folders first. GWToolbox users
should re-export their team list.

## Syncing a new Discord export

There's no importer yet. Manual procedure:

1. Extract the new export into a scratch folder.
2. Apply the existing renames there, so folder names line up with this repository:
   `python3 tools/apply_renames.py --data /path/to/scratch --apply` (plain renames outside git).
3. Diff the scratch folder against `data/Skills` and `data/BUILD_INDEX.md`; take new and changed builds
   over, keep curated edits made here.
4. Run `python3 tools/check_data.py`.

## Checks

`python3 tools/check_data.py` (see the main README, "Checking the data") runs on every pull request and
before each GitHub Pages deploy. Errors block the merge; warnings list clean-up candidates.
