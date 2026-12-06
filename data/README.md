# High-Damage PvE Builds by Profession

Picks from the GW Teams & Builds Discord export, all PvE.
For each profession: one **player build** (paste the code into the skill window) and a **hero team** to run with it.
Folder paths point into `GW-Teams-and-Builds/Skills/` in the zip.

## Installation

1. Unzip `GW-Teams-and-Builds.zip`.
2. Copy the channel folders **inside** `GW-Teams-and-Builds/Skills/` (not the `Skills` folder itself) into the game's template folder:

   | Setup | Template folder |
   |---|---|
   | Windows (standalone or Steam) | `C:\Users\<you>\Documents\Guild Wars\Templates\Skills\` |
   | Documents moved to OneDrive | `C:\Users\<you>\OneDrive\Documents\Guild Wars\Templates\Skills\` |
   | Wine / CrossOver / Steam Proton | `<prefix>/drive_c/users/<you>/Documents/Guild Wars/Templates/Skills/` |

   If `Templates\Skills` doesn't exist, save any build once in game (Skills window → **Save**) and it will be created. You can also create the folders yourself.
3. In game: open the Skills & Attributes window (**K**) → **Load**. The channel folders show up there, and each build folder holds one template per party slot.
4. For heroes: open the hero's panel, go to its Skills tab → **Load**, and pick that slot's file.

Files are named `<slot> [a/b/c alternative] <Primary-Secondary> [note].txt`: slot `01` is the player, `02`–`08` the heroes, and `a`/`b`/`c` are alternatives for the same slot. A section prefix (`B-05`, `C-03`, …) marks another version of that slot from the same post, and an `x` (`x1`, `x2`, …) an extra option outside the default party; the GWToolbox export reads these prefixes. `BUILD_INDEX.md` and this README can stay outside the game folder.

Every build folder needs a `## <channel>` / `### <build>` note heading in `BUILD_INDEX.md`. Run `python3 tools/check_data.py` from the repository root after adding or renaming builds (see the main README, "Checking the data").

| Profession | Player build (concept) | Code | Hero team to pair (folder) |
|---|---|---|---|
| **Warrior** | Melee frontline / Cyclone Axe spam (Zealous axe mod) | `OQASE5JThFJOiFiPvl0kXFqi` · axe: `OQASEZJTSFVi7VKFvl0kXFqi` | `team-physical-balanced/` (pairs with Hundred Blades) or `team-physical-ultimate-for-melee/` |
| **Ranger** | Together as One! bow – Savage Shot / Distracting Shot spikes | `OgATYtLnXCM8xQ1YsmH8tkzg2AA` | `team-tao-dominance/` (top pick) · alt: `team-rangerway-ultimate-para/` |
| **Monk** | Smite / Ray of Judgment | `Owgj4wQc4Q4VUfuE5g+MVfXMvgA` | `team-hero-rojway-smite/` (Vengeful RoJway – 4 smiters + Reversal of Damage) |
| **Necromancer** | Contagion spike (scythe, Foul Feast + Dark Aura) | `OAZEQYxGqHdzEJkAiTSTuFSHwUB` | `team-hero-contagion/` · alt: Barbs + Mark of Pain "Barbsway" (`team-hero-physical-pressure/Team Heroes - Barbsway`) |
| **Mesmer** | Psychic Instability (knockdown shutdown + damage) | `OQBDArwjRhQ5A3U2gmOZALfaAA` | `team-hero-psychic-instability/` · alt: Extend Conditions `OQBDAawDSTA2U1U2kGgcQ5UtlA` → `team-hero-extend-conditions/` |
| **Elementalist** | Invoke Lightning + Teinai's Wind spike | `OgBCgMz0CIgGOYOk3gOU4gLI` | `team-hero-invoke-spike/` · alt: Searing Flames `OgBCoMzEdTvAO4YVTDyAugLI` → `team-hero-dual-elementalist/` |
| **Assassin** | Dagger spam | `OwFj0xfzITOMMMHMxgvl6PxZ0kA` | `team-physical-balanced/` · alt: Barbsway with Way of the Assassin frontline |
| **Ritualist** | Grasping Was Kuurong / melee Rt | `OAKjghiMpS0gOOVOYOMTVM3lIHA` | `team-hero-grasping-was-kuurong/` · alt: Caretaker's Charge `OAOj4oiMJS0gVTOOMTXTlT+gzDA` → `team-hero-caretakers-charge/` |
| **Paragon** | Heroic Refrain spear | `OQGjUqmIKTFZxg9YAh7Yzbn1ubA` | `team-5-heroes-physical/` (Ebon Dust Aura) · alt: `OQGjUZlLKTPYxg9YAh8EXFn1ubA` → `team-hero-star-burst/` (x2 StarBurst) |
| **Dervish** | Avatar of Balthazar melee | `OgCjkqrK7SuXPXBYXXaXZX0kqiA` | `team-hero-fevered-dreams/` · alt: `team-hero-vor-ss-glimmer/` (VoR) |

## Notes

- **Strongest overall for damage:** a TaO Ranger with **TaO Dominance**. A physical core of Rangers plus a Heroic Refrain Paragon (Rampage Pack, Paragonway) comes a close second.
- Hero gear matters a lot: see `BUILD_INDEX.md` and the server's `equipment-heroes` channel (runes, +5 Spawning Power, 20/20 sets).
- Turn off Mark of Pain when you're body-blocking, because it scatters mobs. Use Rigor Mortis only if enemies block.
- The Dervish channel has no posted builds. The Dervish pick comes from team posts that name an Avatar of Balthazar (AoB) Dervish player.
