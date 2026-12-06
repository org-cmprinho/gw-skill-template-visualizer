"use strict";
/* =========================================================================================
   GWToolbox export: turn a team folder into a team for GWToolbox's "Hero Builds" window.

   - herobuilds.json (GWToolbox 8.34+): Documents\GWToolboxpp\<PC name>\configs\default\.
     Schema: GWToolboxpp GWToolboxdll/Windows/HeroBuildsWindow.h (HeroBuildsFile). The window
     reads the file when it opens and writes it when it closes.
   - "/heroteam <party code>": party-loadout code read by TeamBuildEncoder::DaybreakToTeamBuild
     (GWToolboxdll/Utils/TeamBuildEncoder.cpp). Only usable while it fits GW's 120-character chat box.

   Loaded after app.js (uses S, T, t, esc, $, load, save, profHtml, toast, B64).
   ========================================================================================= */

Object.assign(T.en, {
  tbOpen: "GWToolbox", tbTitle: "GWToolbox: hero team",
  tbIntro: "Slot 01 is you; every other slot gets a free hero of the build's profession. Change anything below, then add the team to the export list.",
  tbYourHeroes: "Your heroes", tbSlot: "Slot", tbBuild: "Build", tbHero: "Hero", tbBehavior: "Behaviour",
  tbPlayer: "You (player)", tbNone: "— no hero —", tbFight: "Fight", tbGuard: "Guard", tbAvoid: "Avoid combat",
  tbNoHero: "No free {p} hero", tbWrongProf: "{h} is not a {p}", tbMax: "At most 8 slots: you and 7 heroes.",
  tbAdd: "Add to export list", tbRemove: "Remove from export list", tbInList: "In export list",
  tbExport: "Export…", tbCmd: "Copy /heroteam command",
  tbCmdHelp: "Paste it into chat in an outpost: GWToolbox kicks your heroes, adds these and loads every build.",
  tbCmdLong: "The /heroteam command is too long for the chat box ({n}/120 characters); use the chat link or herobuilds.json.",
  tbLink: "Copy chat link",
  tbLinkHelp: "Paste it into any chat in game. Anyone with GWToolbox, you included, can click it: “Load All” loads the team in an outpost, “Add to My Builds” saves it to Hero Builds.",
  tbLinkLong: "The chat link is too long for the chat box ({n}/120 characters).",
  tbLinkDropped: "Not in the chat link, because GWToolbox's link format leaves out PvE-only skills on heroes and skills without a profession (herobuilds.json keeps them): {s}",
  tbLinkUnsure: "May arrive as a different skill, check after loading: {s}",
  tbHowLink: "Quicker to share: click “Copy chat link”, paste it into chat in game and click the link. “Add to My Builds” saves the team to Hero Builds, and everyone else with GWToolbox can click it too.",
  tbDlgTitle: "Export to GWToolbox",
  tbStep1: "Safest: close Guild Wars first. GWToolbox writes its own hero list to herobuilds.json whenever it saves its settings or the Hero Builds window closes, which would undo the update. If the game keeps running, keep Hero Builds closed and open it right after step 2: opening it reads the file.",
  tbHowAmbiguous: "Another team's name starts the same way, so this may load that team: use Load in Hero Builds instead.",
  tbStep2: "Click “Update herobuilds.json” and pick this file:",
  tbPath: "Documents\\GWToolboxpp\\<PC name>\\configs\\default\\herobuilds.json",
  tbStep3: "In game, go to an outpost and open Hero Builds (Toolbox → Hero Builds, or type /show herobuilds). Click Load next to a team, or type /heroteam <team name> in chat. Teams are grouped by channel.",
  tbHowTitle: "How to load it in game",
  tbHow1: "Install GWToolbox 8.34 or newer and start it with Guild Wars.",
  tbHow2: "Click “Add to export list”, then “Export…” and update your herobuilds.json, best with Guild Wars closed (the export dialog explains why).",
  tbHow3: "In game, go to an outpost and open Hero Builds (Toolbox → Hero Builds, or type /show herobuilds).",
  tbHow4: "Click Load next to the team, or type {c} in chat. GWToolbox kicks your current heroes, adds this team's heroes with their builds and behaviour, and loads your own build if the team has a player slot.",
  tbHowChat: "Small teams can skip the file: in an outpost, paste the copied /heroteam command into chat. It loads the team once and saves nothing.",
  tbHowNote: "Your own bar only loads if your primary profession matches the player slot. Heroes only get skills your account has unlocked, and Razah or mercenary heroes need the profession set under “Your heroes”.",
  tbUpdate: "Update herobuilds.json…", tbDownloadNew: "Download new herobuilds.json", tbClear: "Clear list",
  tbEmpty: "No teams yet. Open a team folder and click “Add to export list”.",
  tbMergeNote: "Teams with the same name and group are replaced; everything else in the file stays. Browsers that can't write files directly (Firefox, Safari) download the updated file instead: save it over the original.",
  tbNewNote: "A new file holds only these teams and replaces all your saved hero teams.",
  tbSaved: "Updated herobuilds.json: {n} teams in the file, {a} from this list.",
  tbDownloaded: "Downloaded herobuilds.json with {n} teams. Save it over the original.",
  tbBadFile: "That isn't a herobuilds.json file.", tbBuildsN: "{n} builds", tbSkipped: "{n} slots without a hero left out",
  tbHeroesIntro: "Untick heroes you haven't unlocked. Razah and mercenary heroes have whatever profession you gave them.",
  tbRazah: "Razah's profession", tbMerc: "Mercenary {i}", tbUnused: "not used", tbClose: "Close",
  tbFlexHeroes: "Razah and mercenary heroes: profession",
  tbBulk: "Add {n} teams that fit your heroes", tbBulkAll: "All {n} teams that fit your heroes are in the list",
  tbBulkNone: "No team fits your heroes", tbBulkAdded: "Added {n} teams to the list.",
  tbBulkHelp: "A team fits when every slot gets one of your heroes (see “Your heroes” below), with at least 3 heroes, builds of at least two professions and at most 8 slots.",
  tbBulkFilter: "Only teams matching the sidebar filter “{q}”.",
  tbListN: "export list: {n}",
});
Object.assign(T.de, {
  tbOpen: "GWToolbox", tbTitle: "GWToolbox: Heldenteam",
  tbIntro: "Slot 01 bist du, jeder andere Slot bekommt einen freien Helden mit dem Beruf des Builds. Passe unten alles an und füge das Team dann der Exportliste hinzu.",
  tbYourHeroes: "Deine Helden", tbSlot: "Slot", tbBuild: "Build", tbHero: "Held", tbBehavior: "Verhalten",
  tbPlayer: "Du (Spieler)", tbNone: "— kein Held —", tbFight: "Kämpfen", tbGuard: "Bewachen", tbAvoid: "Kampf vermeiden",
  tbNoHero: "Kein freier Held: {p}", tbWrongProf: "{h} ist kein {p}", tbMax: "Höchstens 8 Slots: du und 7 Helden.",
  tbAdd: "Zur Exportliste hinzufügen", tbRemove: "Aus der Exportliste entfernen", tbInList: "In der Exportliste",
  tbExport: "Exportieren…", tbCmd: "/heroteam-Befehl kopieren",
  tbCmdHelp: "In einem Außenposten in den Chat einfügen: GWToolbox entlässt deine Helden, fügt diese hinzu und lädt alle Builds.",
  tbCmdLong: "Der /heroteam-Befehl ist zu lang für das Chatfeld ({n}/120 Zeichen); nutze den Chat-Link oder herobuilds.json.",
  tbLink: "Chat-Link kopieren",
  tbLinkHelp: "Im Spiel in einen beliebigen Chat einfügen. Alle mit GWToolbox, auch du, können ihn anklicken: „Load All“ lädt das Team im Außenposten, „Add to My Builds“ speichert es in den Hero Builds.",
  tbLinkLong: "Der Chat-Link ist zu lang für das Chatfeld ({n}/120 Zeichen).",
  tbLinkDropped: "Nicht im Chat-Link, weil das Link-Format von GWToolbox PvE-Fertigkeiten bei Helden und Fertigkeiten ohne Beruf weglässt (herobuilds.json behält sie): {s}",
  tbLinkUnsure: "Kommt eventuell als andere Fertigkeit an, nach dem Laden prüfen: {s}",
  tbHowLink: "Schneller zum Teilen: klicke „Chat-Link kopieren“, füge ihn im Spiel in den Chat ein und klicke den Link. „Add to My Builds“ speichert das Team in den Hero Builds, und alle anderen mit GWToolbox können ihn auch anklicken.",
  tbDlgTitle: "Nach GWToolbox exportieren",
  tbStep1: "Am sichersten: schließe zuerst Guild Wars. GWToolbox schreibt seine eigene Heldenliste in herobuilds.json, sobald es seine Einstellungen speichert oder das Fenster „Hero Builds“ schließt, und würde die Aktualisierung damit rückgängig machen. Läuft das Spiel weiter, lass „Hero Builds“ geschlossen und öffne es direkt nach Schritt 2: beim Öffnen liest es die Datei.",
  tbHowAmbiguous: "Der Name eines anderen Teams beginnt genauso, daher lädt der Befehl eventuell jenes Team: nutze stattdessen „Load“ in den Hero Builds.",
  tbStep2: "Klicke auf „herobuilds.json aktualisieren“ und wähle diese Datei:",
  tbPath: "Dokumente\\GWToolboxpp\\<PC-Name>\\configs\\default\\herobuilds.json",
  tbStep3: "Geh im Spiel in einen Außenposten und öffne „Hero Builds“ (Toolbox → Hero Builds oder /show herobuilds). Klicke neben einem Team auf „Load“ oder tippe /heroteam <Teamname> in den Chat. Die Teams sind nach Kanal gruppiert.",
  tbHowTitle: "So lädst du es im Spiel",
  tbHow1: "Installiere GWToolbox ab Version 8.34 und starte es mit Guild Wars.",
  tbHow2: "Klicke „Zur Exportliste hinzufügen“, dann „Exportieren…“ und aktualisiere deine herobuilds.json, am besten bei geschlossenem Guild Wars (der Exportdialog erklärt warum).",
  tbHow3: "Geh im Spiel in einen Außenposten und öffne „Hero Builds“ (Toolbox → Hero Builds oder /show herobuilds).",
  tbHow4: "Klicke neben dem Team auf „Load“ oder tippe {c} in den Chat. GWToolbox entlässt deine Helden, fügt die Helden dieses Teams mit ihren Builds und ihrem Verhalten hinzu und lädt deinen eigenen Build, wenn das Team einen Spieler-Slot hat.",
  tbHowChat: "Kleine Teams gehen auch ohne Datei: füge den kopierten /heroteam-Befehl in einem Außenposten in den Chat ein. Er lädt das Team einmal und speichert nichts.",
  tbHowNote: "Deine eigene Leiste lädt nur, wenn dein Hauptberuf zum Spieler-Slot passt. Helden bekommen nur Fertigkeiten, die dein Account freigeschaltet hat, und Razah oder Söldnerhelden brauchen den Beruf aus „Deine Helden“.",
  tbUpdate: "herobuilds.json aktualisieren…", tbDownloadNew: "Neue herobuilds.json herunterladen", tbClear: "Liste leeren",
  tbEmpty: "Noch keine Teams. Öffne einen Team-Ordner und klicke „Zur Exportliste hinzufügen“.",
  tbMergeNote: "Teams mit gleichem Namen und gleicher Gruppe werden ersetzt, alles andere in der Datei bleibt. Browser, die Dateien nicht direkt schreiben können (Firefox, Safari), laden stattdessen die aktualisierte Datei herunter: speichere sie über das Original.",
  tbNewNote: "Eine neue Datei enthält nur diese Teams und ersetzt alle gespeicherten Heldenteams.",
  tbSaved: "herobuilds.json aktualisiert: {n} Teams in der Datei, {a} aus dieser Liste.",
  tbDownloaded: "herobuilds.json mit {n} Teams heruntergeladen. Speichere sie über das Original.",
  tbBadFile: "Das ist keine herobuilds.json-Datei.", tbBuildsN: "{n} Builds", tbSkipped: "{n} Slots ohne Held weggelassen",
  tbHeroesIntro: "Entferne den Haken bei Helden, die du nicht freigeschaltet hast. Razah und Söldnerhelden haben den Beruf, den du ihnen gegeben hast.",
  tbRazah: "Razahs Beruf", tbMerc: "Söldner {i}", tbUnused: "nicht genutzt", tbClose: "Schließen",
  tbFlexHeroes: "Razah und Söldnerhelden: Beruf",
  tbBulk: "{n} Teams hinzufügen, die zu deinen Helden passen", tbBulkAll: "Alle {n} Teams, die zu deinen Helden passen, sind in der Liste",
  tbBulkNone: "Kein Team passt zu deinen Helden", tbBulkAdded: "{n} Teams zur Liste hinzugefügt.",
  tbBulkHelp: "Ein Team passt, wenn jeder Slot einen deiner Helden bekommt (siehe „Deine Helden“ unten), mit mindestens 3 Helden, Builds aus mindestens zwei Berufen und höchstens 8 Slots.",
  tbBulkFilter: "Nur Teams, die zum Filter „{q}“ in der Seitenleiste passen.",
  tbListN: "Exportliste: {n}",
});
const fmt = (s, o) => s.replace(/\{(\w)\}/g, (_, k) => o[k] ?? "");

/* ===================================================================== heroes */
// GWToolbox hero IDs (GWCA HeroID) with their fixed primary profession, in the in-game hero panel
// order. Razah and the mercenary heroes come last: their profession is whatever the player set.
const RAZAH = 15, MERC1 = 28, GUARD = 1, MAX_SLOTS = 8, CHAT_MAX = 120;
const HEROES = [
  [2, "Goren", 1], [6, "Koss", 1], [18, "Jora", 1], [38, "Devona", 1],
  [5, "Acolyte Jin", 2], [12, "Margrid the Sly", 2], [19, "Pyre Fierceshot", 2],
  [3, "Tahlkora", 3], [7, "Dunkoro", 3], [27, "Ogden Stonehealer", 3],
  [4, "Master of Whispers", 4], [14, "Olias", 4], [21, "Livia", 4],
  [1, "Norgu", 5], [24, "Gwen", 5], [39, "Ghost of Althea", 5],
  [8, "Acolyte Sousuke", 6], [10, "Zhed Shadowhoof", 6], [26, "Vekk", 6],
  [13, "Zenmai", 7], [20, "Anton", 7], [36, "Miku", 7],
  [25, "Xandra", 8], [37, "Zei Ri", 8],
  [11, "General Morgahn", 9], [17, "Keiran Thackeray", 9], [22, "Hayda", 9],
  [9, "Melonni", 10], [16, "M.O.X.", 10], [23, "Kahmu", 10],
  [RAZAH, "Razah", 0],
  ...[0, 1, 2, 3, 4, 5, 6, 7].map((i) => [MERC1 + i, "Mercenary " + (i + 1), 0]),
].map(([id, name, prof]) => ({ id, name, prof }));
const HERO = Object.fromEntries(HEROES.map((h) => [h.id, h]));
const isMerc = (id) => id >= MERC1 && id < MERC1 + 8;

const isObj = (v) => !!v && typeof v === "object" && !Array.isArray(v);
const isProf = (v) => Number.isInteger(v) && v >= 0 && v <= 10;
function loadJson(k) {
  try { return JSON.parse(load(k, "")); } catch { return undefined; }
}
// Stored settings are checked one level deeper than their type, so a hand-edited or older value can't
// break rendering: cfg is folder path → {rowKey: {inc, opt, hero, beh}}, heroes is
// {razah: prof, mercs: [prof ×8], missing: [hero id]}, list holds folder paths.
function tbCleanCfg(v) {
  const out = {};
  for (const [path, rows] of Object.entries(isObj(v) ? v : {})) {
    if (!isObj(rows)) continue;
    const kept = Object.fromEntries(Object.entries(rows).filter(([, c]) => isObj(c)));
    if (Object.keys(kept).length) out[path] = kept;
  }
  return out;
}
function tbCleanHeroes(v) {
  const out = {};
  if (!isObj(v)) return out;
  if (isProf(v.razah)) out.razah = v.razah;
  if (Array.isArray(v.mercs)) out.mercs = Array.from({ length: 8 }, (_, i) => (isProf(v.mercs[i]) ? v.mercs[i] : 0));
  if (Array.isArray(v.missing)) out.missing = v.missing.filter(Number.isInteger);
  return out;
}
const TB = {
  cfg: {}, list: [], heroes: {},
  open: load("toolbox.open", "0") === "1",
  heroesOpen: false,
  helpOpen: false,
};
function tbLoadStored() {
  TB.cfg = tbCleanCfg(loadJson("toolbox.cfg"));
  const list = loadJson("toolbox.list");
  TB.list = Array.isArray(list) ? list.filter((p) => typeof p === "string") : [];
  TB.heroes = tbCleanHeroes(loadJson("toolbox.heroes"));
}
tbLoadStored();
// Writes only the parts that changed, so another tab's export list or heroes aren't overwritten.
function saveTb(...keys) {
  for (const k of keys) save("toolbox." + k, JSON.stringify(TB[k]));
}

function heroProf(id) {
  if (id === RAZAH) return TB.heroes.razah ?? 5;   // most players keep Razah as a Mesmer
  if (isMerc(id)) return TB.heroes.mercs?.[id - MERC1] ?? 0;
  return HERO[id]?.prof ?? 0;
}
const heroOwned = (id) => !(TB.heroes.missing || []).includes(id);
const profName = (p) => S.db.professions[p]?.[S.lang] ?? "?";

/* ===================================================================== slots → team */
// Files are "<slot> [a/b/c] <Prim-Sec> [note]", optionally with a section prefix ("B-05" = another
// version of slot 05) or an "x" for extra options. Every file of one slot number is a variant of that row.
function tbRows(folder) {
  const rows = new Map();
  folder.files.forEach((file, i) => {
    const m = /^(?:[A-Z]-)?(x?)(\d+)/.exec(file.name);
    const key = m ? m[1] + Number(m[2]) : "?" + i;
    if (!rows.has(key)) {
      rows.set(key, { key, extra: !m || m[1] === "x", num: m ? Number(m[2]) : 1e9, label: m ? m[1] + m[2] : "–", files: [] });
    }
    rows.get(key).files.push(file);
  });
  return [...rows.values()].sort((a, b) => a.extra - b.extra || a.num - b.num);
}

function tbState(folder, cfg = TB.cfg[folder.path] || {}) {
  const rows = tbRows(folder);
  let defaults = 0, count = 0;
  for (const r of rows) {
    const c = cfg[r.key] || {};
    r.opt = Math.min(Math.max(0, c.opt | 0), r.files.length - 1);
    r.file = r.files[r.opt];
    r.tpl = r.file.tpl?.primary ? r.file.tpl : null;   // GWToolbox rejects a build without primary profession
    r.beh = [0, 1, 2].includes(c.beh) ? c.beh : GUARD;
    const def = !r.extra && !!r.tpl && defaults < MAX_SLOTS;   // first 8 regular slots
    if (def) defaults++;
    r.inc = !!r.tpl && (typeof c.inc === "boolean" ? c.inc : def) && count < MAX_SLOTS;
    if (r.inc) count++;
    r.hero = undefined;
  }
  const inc = rows.filter((r) => r.inc);
  const used = new Set();
  let player = null;
  for (const r of inc) {                    // explicit choices first
    const h = cfg[r.key]?.hero;
    if (h === 0 && !player) { r.hero = 0; player = r; }
    else if (h > 0 && HERO[h] && heroOwned(h) && !used.has(h)) { r.hero = h; used.add(h); }
  }
  if (!player) {                            // slot 01 is the player unless set otherwise
    const p = inc.find((r) => r.hero === undefined && r.num === 1 && !r.extra && cfg[r.key]?.hero == null);
    if (p) p.hero = 0;
  }
  for (const r of inc) {                    // the rest: first free hero of the build's profession
    if (r.hero !== undefined) continue;
    const h = HEROES.find((x) => heroProf(x.id) > 0 && heroProf(x.id) === r.tpl.primary && heroOwned(x.id) && !used.has(x.id));
    r.hero = h ? h.id : null;
    if (h) used.add(h.id);
  }
  // A party is you plus at most 7 heroes: without a player slot only 7 rows fit.
  const hasPlayer = inc.some((r) => r.hero === 0);
  const limit = hasPlayer ? MAX_SLOTS : MAX_SLOTS - 1;
  while (inc.length > limit) {
    const r = inc.pop();
    r.inc = false;
    r.hero = undefined;
  }
  return { rows, inc, full: inc.length >= limit };
}

// Whether ticking an unticked row would include it without pushing out a row that is ticked now: run the
// slot logic with the tick applied (the row can become the player slot and raise the limit, be pushed
// out by earlier rows, or push out a later one).
function tbCanAdd(folder, key, current) {
  const cfg = TB.cfg[folder.path] || {};
  const sim = new Set(tbState(folder, { ...cfg, [key]: { ...cfg[key], inc: true } }).inc.map((r) => r.key));
  return sim.has(key) && current.every((r) => sim.has(r.key));
}

function tbBuildName(file) {
  const elite = (file.tpl?.skills ?? []).map((s) => S.db.skills[s]).find((sk) => sk?.elite);
  return (elite ? `${file.name} · ${elite.name}` : file.name).slice(0, 120);
}

// The team name is the folder name with runs of spaces collapsed: /heroteam rebuilds the typed name from
// single-space-separated words, so "A  B" could never be typed.
const tbSpaces = (s) => String(s ?? "").replace(/\s+/g, " ").trim();
const tbLeaf = (path) => tbSpaces(path.split("/").pop());

function tbTeam(folder) {
  const st = tbState(folder);
  const parts = folder.path.split("/");
  const rows = st.inc.filter((r) => r.hero != null);
  return {
    path: folder.path,
    name: tbLeaf(folder.path),
    group: parts.length > 1 ? parts[parts.length - 2] : "",
    rows,
    st,
    skipped: st.inc.length - rows.length,
    builds: rows.map((r) => ({
      name: tbBuildName(r.file), code: r.file.code, hero_id: r.hero,
      show_panel: false, behavior: r.hero === 0 ? GUARD : r.beh, disabled_skills: 0,
    })),
  };
}

/* ===================================================================== party code (/heroteam) */
// Bit layout read by TeamBuildEncoder::DaybreakToTeamBuild, LSB first: header 15 (4), type 1 (4),
// count (4); per build: hero id (8), prof code (2), primary + secondary (4 each), attribute count (4),
// attribute code (4) with id (code+4) + rank (4) each, skill code (4) with 8 skill ids (code+8 each).
// The field widths are written like GW's own skill templates do, so skill ids above 511 survive.
function partyCode(entries) {
  const bits = [];
  const w = (v, n) => { for (let i = 0; i < n; i++) bits.push((v >>> i) & 1); };
  const extra = (max, base) => Math.max(0, (max > 0 ? 32 - Math.clz32(max) : 0) - base);
  w(15, 4); w(1, 4); w(entries.length, 4);
  for (const { hero, tpl } of entries) {
    w(hero, 8);
    w(0, 2); w(tpl.primary, 4); w(tpl.secondary, 4);
    w(tpl.attrs.length, 4);
    const ac = extra(Math.max(0, ...tpl.attrs.map((a) => a.id)), 4);
    w(ac, 4);
    for (const a of tpl.attrs) { w(a.id, ac + 4); w(a.rank, 4); }
    const sc = extra(Math.max(0, ...tpl.skills), 8);
    w(sc, 4);
    for (const s of tpl.skills) w(s, sc + 8);
  }
  while (bits.length % 8) bits.push(0);   // GWToolbox packs whole bytes into 6-bit characters
  let out = "";
  for (let i = 0; i < bits.length; i += 6) {
    let v = 0;
    for (let j = 0; j < 6 && i + j < bits.length; j++) v |= bits[i + j] << j;
    out += B64[v];
  }
  return out;
}

/* ===================================================================== chat link ([TB;…]) */
// GWToolbox's own team link (TeamBuildEncoder::TeamBuildToEncoded, 8.34). Pasted into chat, it shows as
// "Teambuild: <sender>'s Teambuild"; clicking it offers "Load All" and "Add to My Builds".
// Bits, LSB first: magic 0xE (4), count (4); per build: hero id (6), primary + secondary (4 each),
// attribute slot count (4), slot mask, rank (4) per set slot, wide flag (1), 8 skill positions (8 or 9).
// A skill is stored as its 1-based position in GetAccessibleSkills() (0 = left out), a list GWToolbox
// builds from the game's skill table. We rebuild it from our wiki data plus:
// - kUnlockedSkills, GWToolbox's table of equippable (non-PvE) skills;
const TB_EQUIPPABLE = [
  0xFFEFEFE6, 0xEFFFFFFF, 0xFFFFFF3E, 0xFFFFFFFF, 0xFFFFFFFF, 0xFFFFFFFD, 0xFFFFFFFF, 0xFFFFFFFF, 0xFFFFFFFF, 0xFFFFFFFF,
  0xFFFFFFFF, 0xFFFDFFFF, 0x9BFDFFFF, 0xFFFFFFC0, 0x3DFFFFFF, 0x00000000, 0x00000000, 0x1C000000, 0x00000000, 0x00000000,
  0x00000000, 0x00000000, 0x00000000, 0x58000000, 0x8FFFFFBE, 0xDFFFFF7F, 0xDC7FFFFD, 0x3BFFF0EF, 0xEBFEFFFC, 0xEFFDEFFF,
  0xFEFFE01F, 0xFC00003F, 0xF33F7FFF, 0x7EF8FC6B, 0xEE000FED, 0x0563EF4B, 0x00000000, 0xBA6FFD80, 0xF1FFFFFE, 0x003FFEBE,
  0x00000000, 0xFFE00000, 0xFFFDDFFF, 0xFFFFC07F, 0x000001FF, 0xFE000000, 0xDFAFFFDF, 0xFFFFFF7F, 0xFFFFFFFF, 0xFFFFBFFF,
  0x0000003F, 0xFFFFFFFE, 0xFFF80001, 0xFF80007F, 0xFFFBFF7F, 0x01FFFFFF, 0x00000000, 0x00000000, 0x00000000, 0x00000000,
  0x00000000, 0x00000000, 0xFFFFFFDC, 0x00000007, 0x0FFFFFF0, 0x00000000, 0xFF800000, 0x0000007F, 0xFFFFFC00, 0x70000007,
];
// - the PvE-only profession skills (Time Ward … Heroic Refrain, Soul Ignition): PvE without a title
//   track, so they skip the equippable check and sort in with their profession (the wiki lists Soul
//   Ignition as PvE-only, although its description doesn't say so);
const TB_PVE_PROF = new Set([3422, 3423, 3424, 3425, 3426, 3427, 3428, 3429, 3430, 3431, 3446]);
// - title-track skills that have no wiki page: the Norn forms (Ursan/Volfen/Raven skills) and the two
//   "Blood Washes Blood" Ursan variants, plus two more above ID 2415 that only the game knows, counted at
//   the end. Checked against a real GWToolbox link: every position on a Ranger player bar matches.
const TB_TITLE_HIDDEN = [2375, 2376, 2377, 2378, 2380, 2381, 2382, 2383, 2385, 2386, 2387, 2388, 2395, 2396];
const TB_TITLE_UNKNOWN = 2;
// Title skills whose position depends on where those hidden entries really sit: on the player's own bar
// they are a best guess.
const TB_UNSURE = new Set([2374, 2379, 2384, 2416, 2417, 2418, 2420, 2421, 2422, 2423]);
// kProfessionAttributes: each profession's attributes in GWToolbox's order (GW attribute ids).
const TB_PROF_ATTRS = {
  1: [17, 21, 20, 18, 19], 2: [23, 25, 22, 24], 3: [13, 16, 15, 14], 4: [7, 5, 6, 4], 5: [2, 0, 1, 3],
  6: [10, 12, 9, 11, 8], 7: [31, 35, 29, 30], 8: [33, 34, 32, 36], 9: [38, 40, 39, 37], 10: [43, 41, 44, 42],
};
// Western character table (the one GWToolbox uses outside Korea, China and Japan): 512 values, 9 bits each.
const TB_CHARS = [[0x20, 27], [0x3D, 1], [0x3F, 28], [0x5C, 1], [0x5E, 33], [0xA1, 223], [0x2010, 166], [0x391, 33]];
const TB_MAGIC = 0xE;

let tbSkills = null;
const tbLists = new Map();
function tbAccessible(primary, secondary, isHero) {
  if (!tbSkills) {
    const profId = Object.fromEntries(Object.entries(S.db.professions).map(([id, p]) => [p.en, +id]));
    const equippable = (id) => ((TB_EQUIPPABLE[id >>> 5] ?? 0) >>> (id & 31)) & 1;
    const prof = [], title = [...TB_TITLE_HIDDEN];
    for (const [key, sk] of Object.entries(S.db.skills)) {
      const id = +key;
      if (sk.name.includes("(PvP)")) continue;
      if (/ rank$/.test(sk.attr || "")) { title.push(id); continue; }
      if (!equippable(id) && !TB_PVE_PROF.has(id)) continue;
      // Profession "None" (0) is kept: GWToolbox matches it to a build without secondary profession.
      if (profId[sk.prof] !== undefined) prof.push({ id, prof: profId[sk.prof], attr: S.attrByEn[sk.attr] ?? -1 });
    }
    prof.sort((a, b) => a.id - b.id);
    title.sort((a, b) => a - b);
    tbSkills = { prof, title };
  }
  const key = `${primary}/${secondary}/${isHero}`;
  if (tbLists.has(key)) return tbLists.get(key);
  const pri = TB_PROF_ATTRS[primary] || [], sec = TB_PROF_ATTRS[secondary] || [];
  const b = [[], [], [], [], [], [], []];   // primary 3 first attrs, other primary, same for secondary, no attr ×2, title
  for (const s of tbSkills.prof) {
    if (s.prof === primary) { const i = pri.indexOf(s.attr); b[i < 0 ? 4 : i < 3 ? 0 : 1].push(s.id); }
    else if (s.prof === secondary) { const i = sec.indexOf(s.attr); b[i < 0 ? 5 : i < 3 ? 2 : 3].push(s.id); }
  }
  if (!isHero) b[6] = [...tbSkills.title, ...Array(TB_TITLE_UNKNOWN).fill(-1)];
  const list = (isHero ? [0, 1, 2, 3, 4, 5] : [0, 6, 2, 1, 3, 4, 5]).flatMap((i) => b[i]);
  tbLists.set(key, list);
  return list;
}

// entries: [{hero, tpl}] → {link: "[TB;…]", dropped: [{entry, sid}], unsure: [{entry, sid}]}
function chatLink(entries) {
  const bits = [];
  const w = (v, n) => { for (let i = 0; i < n; i++) bits.push((v >>> i) & 1); };
  const dropped = [], unsure = [];
  w(TB_MAGIC, 4); w(entries.length, 4);
  for (const e of entries) {
    const { hero, tpl } = e;
    w(hero, 6); w(tpl.primary, 4); w(tpl.secondary, 4);
    const slots = [...(TB_PROF_ATTRS[tpl.primary] || []), ...(TB_PROF_ATTRS[tpl.secondary] || [])];
    let mask = 0;
    const ranks = [];
    slots.forEach((attr, i) => {
      const rank = tpl.attrs.find((a) => a.id === attr)?.rank ?? 0;
      if (rank > 0) { mask |= 1 << i; ranks.push(rank); }
    });
    w(slots.length, 4); w(mask, slots.length);
    for (const r of ranks) w(r, 4);
    const list = tbAccessible(tpl.primary, tpl.secondary, hero !== 0);
    const pos = tpl.skills.map((sid) => {
      if (!sid) return 0;
      const i = list.indexOf(sid) + 1;
      if (!i) dropped.push({ entry: e, sid });
      else if (hero === 0 && TB_UNSURE.has(sid)) unsure.push({ entry: e, sid });
      return i;
    });
    const wide = Math.max(...pos) > 255 ? 1 : 0;
    w(wide, 1);
    for (const p of pos) w(p, wide ? 9 : 8);
  }
  while (bits.length % 8) bits.push(0);   // whole bytes, then 9 bits per character
  let out = "";
  for (let i = 0; i < bits.length; i += 9) {
    let v = 0;
    for (let j = 0; j < 9 && i + j < bits.length; j++) v |= bits[i + j] << j;
    for (const [base, size] of TB_CHARS) {
      if (v < size) { out += String.fromCharCode(base + v); break; }
      v -= size;
    }
  }
  return { link: `[TB;${out}]`, dropped, unsure };
}

// "/heroteam <name>": before looking a name up, GWToolbox (CmdHeroTeamBuild) tries the argument as a code:
// - IsEncodedTeamBuild: the first character's value in the Western or Asian table has low nibble 0xE or
//   0xD (names starting with e.g. "b", "r", "A", "-" or "Ä");
// - IsDaybreakTeamBuild: the leading base64 characters of the first 6 decode to a first byte of 0x1F
//   (names like "fow…" or "for…").
// Either way the name fails with "Failed to decode team build code". The lookup itself compares
// ToLower(RemovePunctuation()) prefixes (ASCII case, ASCII punctuation), so flip the case of an ASCII first
// letter, or else put a "!" in front (punctuation, and no code starts with it).
const TB_ASIAN_LAST = [0xFF01, 33];   // the Asian table swaps the last range for halfwidth forms
function tbLooksLikeCode(s) {
  const cp = s.codePointAt(0);
  for (const table of [TB_CHARS, [...TB_CHARS.slice(0, -1), TB_ASIAN_LAST]]) {
    let off = 0;
    for (const [base, size] of table) {
      if (cp >= base && cp < base + size) {
        if ([0xE, 0xD].includes((off + cp - base) & 0xF)) return true;
        break;
      }
      off += size;
    }
  }
  let byte = 0, bit = 0;
  for (const c of s.slice(0, 6)) {
    const v = B64.indexOf(c);
    if (v < 0) break;
    for (let i = 0; i < 6 && bit < 8; i++, bit++) byte |= ((v >> i) & 1) << bit;
  }
  return bit > 0 && byte === 0x1F;
}

function tbCmdName(name) {
  if (!tbLooksLikeCode(name)) return name;
  const c = name[0];
  if (/[A-Za-z]/.test(c)) {
    const flipped = (c === c.toLowerCase() ? c.toUpperCase() : c.toLowerCase()) + name.slice(1);
    if (!tbLooksLikeCode(flipped)) return flipped;
  }
  return "!" + name;
}

// GWToolbox's /heroteam takes the first team whose name starts with the typed one (GetTeambuildByName), so
// a name that is the start of another team's name (or the same name in another channel) is ambiguous.
const tbNameKey = (s) => s.replace(/[!-\/:-@\[-`{-~]/g, "").replace(/[A-Z]/g, (c) => c.toLowerCase());
function tbNameAmbiguous(folder) {
  const own = tbNameKey(tbLeaf(folder.path));
  return S.folders.some((f) => f !== folder && tbNameKey(tbLeaf(f.path)).startsWith(own));
}

/* ===================================================================== herobuilds.json */
function tbParse(text) {
  let file;
  try { file = JSON.parse(String(text).replace(/^﻿/, "")); } catch { file = null; }
  // GWToolbox always writes both lists, so anything else is a different JSON file picked by mistake.
  if (!isObj(file) || !Array.isArray(file.teambuilds) || ("groups" in file && !Array.isArray(file.groups))) {
    throw new Error(t("tbBadFile"));
  }
  return file;
}

// Adds the teams to a parsed herobuilds.json (or a new one). A team with the same name and group is
// replaced in place (keeping its ui_id and mode); every other entry and key in the file is kept.
function tbMerge(file, teams) {
  file = isObj(file) ? file : {};
  if (!Array.isArray(file.teambuilds)) file.teambuilds = [];
  if (!Array.isArray(file.groups)) file.groups = [];
  let maxId = 0;
  for (const tb of file.teambuilds) if (/^\d+$/.test(tb?.ui_id ?? "")) maxId = Math.max(maxId, +tb.ui_id);
  let maxOrder = Math.max(-1, ...file.groups.map((g) => +g?.sort_order || 0));
  for (const team of teams) {
    const entry = { name: team.name, ui_id: "", mode: 0, group: team.group, builds: team.builds };
    // Names are compared with runs of spaces collapsed, so a team exported before that change is replaced.
    const i = file.teambuilds.findIndex((tb) => tb && tbSpaces(tb.name) === team.name && (tb.group || "") === team.group);
    if (i >= 0) {
      entry.ui_id = file.teambuilds[i].ui_id || String(++maxId);
      entry.mode = file.teambuilds[i].mode ?? 0;
      file.teambuilds[i] = entry;
    } else {
      entry.ui_id = String(++maxId);
      file.teambuilds.push(entry);
    }
    if (team.group && !file.groups.some((g) => g?.name === team.group)) {
      file.groups.push({ name: team.group, sort_order: ++maxOrder });
    }
  }
  return file;
}
const tbStringify = (file) => JSON.stringify(file, null, 3);

function tbListTeams() {
  return TB.list.map((p) => S.folders.find((f) => f.path === p)).filter(Boolean).map(tbTeam);
}

// Folders that work as a hero team with the player's heroes: every slot gets a hero (or is the player),
// at least 3 heroes and 2 professions (leaves out guide fragments and one-profession build sets), and no
// more regular slots than fit a party (leaves out 12-player teams). Only folders matching the sidebar filter.
function tbFittingTeams() {
  const q = S.filter.trim().toLowerCase();
  return S.folders.filter((f) => {
    if (q && !folderMatches(f, q)) return false;
    const tm = tbTeam(f);
    const regular = tm.st.rows.filter((r) => !r.extra && r.tpl).length;
    const hasPlayer = tm.builds.some((b) => b.hero_id === 0);
    return tm.skipped === 0
      && tm.builds.filter((b) => b.hero_id > 0).length >= 3
      && new Set(tm.rows.map((r) => r.tpl.primary)).size >= 2
      && regular <= (hasPlayer ? MAX_SLOTS : MAX_SLOTS - 1);
  });
}

/* ===================================================================== panel */
function tbHeroOptions(r, usedBy) {
  const opts = [];
  if (r.hero == null) opts.push(`<option value="" selected>${esc(t("tbNone"))}</option>`);
  opts.push(`<option value="0"${r.hero === 0 ? " selected" : ""}>${esc(t("tbPlayer"))}</option>`);
  const list = HEROES.filter((h) => heroOwned(h.id) && heroProf(h.id) > 0 && heroProf(h.id) === r.tpl.primary);
  if (r.hero > 0 && !list.includes(HERO[r.hero])) list.unshift(HERO[r.hero]);
  for (const h of list) {
    const other = usedBy.get(h.id);
    const note = other && other !== r ? ` (${other.label})` : "";
    opts.push(`<option value="${h.id}"${r.hero === h.id ? " selected" : ""}>${esc(h.name + note)}</option>`);
  }
  return opts.join("");
}

function tbRowHtml(r, full, usedBy) {
  const variant = r.files.length > 1
    ? `<select data-tb="opt" title="${esc(r.file.name)}">${r.files.map((f, i) =>
        `<option value="${i}"${i === r.opt ? " selected" : ""}>${esc(f.name)}</option>`).join("")}</select>`
    : `<span class="tb-file" title="${esc(r.file.name)}">${esc(r.file.name)}</span>`;
  if (!r.tpl) {   // keep the variant menu so a readable alternative can still be picked
    return `<tr data-row="${esc(r.key)}" class="off"><td></td><td class="tb-slot">${esc(r.label)}</td>
      <td><div class="tb-build">${variant}</div></td><td class="tb-warn">${esc(t("invalid"))}</td></tr>`;
  }
  let warn = "";
  if (r.inc && r.hero === null) warn = fmt(t("tbNoHero"), { p: profName(r.tpl.primary) });
  else if (r.inc && r.hero > 0 && heroProf(r.hero) !== r.tpl.primary) {
    warn = fmt(t("tbWrongProf"), { h: HERO[r.hero].name, p: profName(r.tpl.primary) });
  }
  const beh = ["tbFight", "tbGuard", "tbAvoid"].map((k, i) =>
    `<option value="${i}"${i === r.beh ? " selected" : ""}>${esc(t(k))}</option>`).join("");
  return `<tr data-row="${esc(r.key)}" class="${r.inc ? "" : "off"}">
    <td><input type="checkbox" data-tb="inc"${r.inc ? " checked" : ""}${!r.inc && !r.canAdd ? " disabled" : ""}
      aria-label="${esc(t("tbSlot") + " " + r.label)}"></td>
    <td class="tb-slot">${esc(r.label)}</td>
    <td><div class="tb-build"><span class="profs">${profHtml(r.tpl.primary)}${profHtml(r.tpl.secondary)}</span>${variant}</div></td>
    <td>${r.inc ? `<div class="tb-hero"><select data-tb="hero" aria-label="${esc(t("tbHero"))}">${tbHeroOptions(r, usedBy)}</select>${
        r.hero > 0 ? `<select data-tb="beh" aria-label="${esc(t("tbBehavior"))}">${beh}</select>` : ""}</div>` : ""}
      ${warn ? `<div class="tb-warn">${esc(warn)}</div>` : ""}</td>
  </tr>`;
}

function tbPanelHtml(folder) {
  if (!folder || !folder.files.some((f) => f.tpl)) return "";
  const team = tbTeam(folder);
  const { rows, inc, full } = team.st;
  for (const r of rows) if (!r.inc && r.tpl) r.canAdd = tbCanAdd(folder, r.key, inc);
  const usedBy = new Map(inc.filter((r) => r.hero > 0).map((r) => [r.hero, r]));
  const inList = TB.list.includes(folder.path);
  let cmd = "", fits = false;
  if (team.rows.length) {
    const line = "/heroteam " + partyCode(team.rows.map((r) => ({ hero: r.hero, tpl: r.tpl })));
    fits = line.length <= CHAT_MAX;
    cmd = fits
      ? `<button type="button" data-copy="${esc(line)}">${esc(t("tbCmd"))}</button>
         <span class="tb-note">${esc(t("tbCmdHelp"))}</span>`
      : `<span class="tb-note">${esc(fmt(t("tbCmdLong"), { n: line.length }))}</span>`;
  }
  let link = "";
  if (team.rows.length) {
    const res = chatLink(team.rows.map((r) => ({ hero: r.hero, tpl: r.tpl, label: r.label })));
    const names = (list) => list.map(({ entry, sid }) => {
      const sk = S.db.skills[sid];
      return `${sk ? skillText(sk, "name").text : "#" + sid} (${entry.label})`;
    }).join(", ");
    // GWToolbox refuses to send a link of 120 characters or more (TeamBuild::ChatCodeTooLong).
    link = res.link.length < CHAT_MAX
      ? `<div class="tb-actions"><button type="button" class="primary" data-copy="${esc(res.link)}">${esc(t("tbLink"))}</button>
           <span class="tb-note">${esc(t("tbLinkHelp"))}</span></div>`
      : `<div class="tb-actions"><span class="tb-note">${esc(fmt(t("tbLinkLong"), { n: res.link.length }))}</span></div>`;
    if (res.dropped.length) link += `<p class="tb-warn">${esc(fmt(t("tbLinkDropped"), { s: names(res.dropped) }))}</p>`;
    if (res.unsure.length) link += `<p class="tb-warn">${esc(fmt(t("tbLinkUnsure"), { s: names(res.unsure) }))}</p>`;
  }
  return `
  <details class="tb"${TB.open ? " open" : ""}>
    <summary>${esc(t("tbTitle"))}${inList ? `<span class="tb-ok">✓ ${esc(t("tbInList"))}</span>` : ""}</summary>
    <div class="tb-body">
      <p class="tb-note">${esc(t("tbIntro"))} <button type="button" class="linkish" data-tbact="heroes">${esc(t("tbYourHeroes"))}</button></p>
      ${tbHowHtml(team.name, fits, tbNameAmbiguous(folder))}
      <div class="tb-scroll"><table class="tb-table">
        <thead><tr><th></th><th>${esc(t("tbSlot"))}</th><th>${esc(t("tbBuild"))}</th><th>${esc(t("tbHero"))} · ${esc(t("tbBehavior"))}</th></tr></thead>
        <tbody>${rows.map((r) => tbRowHtml(r, full, usedBy)).join("")}</tbody>
      </table></div>
      ${full && rows.some((r) => !r.inc && r.tpl) ? `<p class="tb-note">${esc(t("tbMax"))}</p>` : ""}
      <div class="tb-actions">
        <button type="button" class="${inList ? "" : "primary"}" data-tbact="${inList ? "remove" : "add"}"${team.rows.length || inList ? "" : " disabled"}>${esc(t(inList ? "tbRemove" : "tbAdd"))}</button>
        <button type="button" data-tbact="dialog">${esc(t("tbExport"))}</button>
      </div>
      ${link}
      <div class="tb-actions">${cmd}</div>
    </div>
  </details>`;
}

// Escaped text with its first "GWToolbox" turned into a link to the GWToolbox site.
const tbLinkify = (html) =>
  html.replace("GWToolbox", '<a href="https://www.gwtoolbox.com/" target="_blank" rel="noopener">GWToolbox</a>');

// Short in-game guide; `name` is the team as GWToolbox will list it, `chat` whether the
// /heroteam party-code button is offered for this team.
function tbHowHtml(name, chat, ambiguous) {
  const step4 = esc(t("tbHow4")).replace("{c}", () => `<code>/heroteam ${esc(tbCmdName(name))}</code>`)
    + (ambiguous ? ` <span class="tb-warn">${esc(t("tbHowAmbiguous"))}</span>` : "");
  return `<details class="tb-help"${TB.helpOpen ? " open" : ""}>
    <summary>${esc(t("tbHowTitle"))}</summary>
    <ol>
      <li>${tbLinkify(esc(t("tbHow1")))}</li>
      <li>${esc(t("tbHow2"))}</li>
      <li>${esc(t("tbHow3"))}</li>
      <li>${step4}</li>
    </ol>
    <p class="tb-note">${esc(t("tbHowLink"))}</p>
    ${chat ? `<p class="tb-note">${esc(t("tbHowChat"))}</p>` : ""}
    <p class="tb-note">${esc(t("tbHowNote"))}</p>
  </details>`;
}

function tbRefreshPanel(focus) {
  const main = $("#main"), old = $(".tb", main);
  if (!old || !main._folder) return;
  const top = main.scrollTop;
  old.outerHTML = tbPanelHtml(main._folder);
  main.scrollTop = top;
  if (focus) $(`.tb tr[data-row="${CSS.escape(focus.row)}"] [data-tb="${focus.field}"]`, main)?.focus();
}

function tbUpdateBadge() {
  const n = TB.list.filter((p) => S.folders.some((f) => f.path === p)).length;
  $("#tb-count").textContent = n ? String(n) : "";
  $("#tb-open").setAttribute("aria-label", n ? `${t("tbOpen")}, ${fmt(t("tbListN"), { n })}` : t("tbOpen"));
}

function tbOnPanelChange(e) {
  const el = e.target.closest(".tb [data-tb]");
  const tr = el?.closest("tr[data-row]");
  const folder = $("#main")._folder;
  if (!tr || !folder) return;
  const key = tr.dataset.row, field = el.dataset.tb;
  const cfg = (TB.cfg[folder.path] ||= {});
  const c = (cfg[key] ||= {});
  if (field === "inc") c.inc = el.checked;
  else if (field === "opt") c.opt = +el.value;
  else if (field === "beh") c.beh = +el.value;
  else if (field === "hero") {
    if (el.value === "") delete c.hero;
    else {
      // A hero (or the player) taken from another row: that row falls back to automatic choice.
      const id = +el.value;
      for (const [k, other] of Object.entries(cfg)) if (k !== key && other.hero === id) delete other.hero;
      c.hero = id;
    }
  }
  for (const [k, other] of Object.entries(cfg)) if (!Object.keys(other).length) delete cfg[k];
  if (!Object.keys(cfg).length) delete TB.cfg[folder.path];
  saveTb("cfg");
  tbRefreshPanel({ row: key, field });
  tbRenderDialog();
}

function tbOnPanelClick(e) {
  const b = e.target.closest(".tb [data-tbact]");
  const folder = $("#main")._folder;
  if (!b || !folder) return;
  const act = b.dataset.tbact;
  if (act === "add" && !TB.list.includes(folder.path)) TB.list.push(folder.path);
  if (act === "remove") TB.list = TB.list.filter((p) => p !== folder.path);
  if (act === "add" || act === "remove") { saveTb("list"); tbUpdateBadge(); tbRefreshPanel(); return; }
  if (act === "heroes") TB.heroesOpen = true;
  tbOpenDialog();
  const sec = act === "heroes" && $("#tb-dialog .tb-heroes");
  if (sec) {                                  // the section is at the bottom of the dialog
    sec.scrollIntoView({ block: "start" });
    $("summary", sec)?.focus({ preventScroll: true });
  }
}

/* ===================================================================== export dialog */
function tbProfOptions(sel, allowNone) {
  const opts = allowNone ? [`<option value="0"${!sel ? " selected" : ""}>${esc(t("tbUnused"))}</option>`] : [];
  for (let p = 1; p <= 10; p++) opts.push(`<option value="${p}"${p === sel ? " selected" : ""}>${esc(profName(p))}</option>`);
  return opts.join("");
}

function tbHeroesHtml() {
  // One column per profession (icon + name, then its heroes), then Razah and the mercenaries.
  const profs = [];
  for (let p = 1; p <= 10; p++) {
    const hs = HEROES.filter((h) => h.prof === p).map((h) =>
      `<label><input type="checkbox" data-tbhero="${h.id}"${heroOwned(h.id) ? " checked" : ""}><span>${esc(h.name)}</span></label>`).join("");
    profs.push(`<div class="tb-prof" role="group" aria-label="${esc(profName(p))}">
      <div class="tb-prof-head">${profHtml(p)}<span>${esc(profName(p))}</span></div>${hs}</div>`);
  }
  const flex = [`<label><span>Razah</span><select data-tbrazah aria-label="${esc(t("tbRazah"))}">${tbProfOptions(TB.heroes.razah ?? 5, true)}</select></label>`];
  for (let i = 0; i < 8; i++) {
    const name = fmt(t("tbMerc"), { i: i + 1 });
    flex.push(`<label><span>${esc(name)}</span><select data-tbmerc="${i}" aria-label="${esc(name)}">${tbProfOptions(TB.heroes.mercs?.[i] ?? 0, true)}</select></label>`);
  }
  return `<details class="tb-heroes"${TB.heroesOpen ? " open" : ""}>
    <summary>${esc(t("tbYourHeroes"))}</summary>
    <p class="tb-note">${esc(t("tbHeroesIntro"))}</p>
    <div class="tb-hero-grid">${profs.join("")}</div>
    <div class="tb-prof-head tb-flex-head"><span>${esc(t("tbFlexHeroes"))}</span></div>
    <div class="tb-flex">${flex.join("")}</div>
  </details>`;
}

// The dialog is rebuilt on every change: remember which control had focus and put it back afterwards.
const TB_FOCUS_KEYS = ["tbhero", "tbmerc", "tbrazah", "tbdlg", "tbrm"];
function tbRestoreFocus(dlg, el, index) {
  const key = el && TB_FOCUS_KEYS.find((k) => k in el.dataset);
  if (!key) return;
  let next = $(`[data-${key}="${CSS.escape(el.dataset[key])}"]`, dlg);
  if (!next && key === "tbrm") {               // a removed team: its neighbour in the list
    const all = dlg.querySelectorAll("[data-tbrm]");
    next = all[Math.min(index, all.length - 1)];
  }
  if (!next || next.disabled) next = $('[data-tbdlg="update"]:not(:disabled)', dlg) || $('[data-tbdlg="close"]', dlg);
  next?.focus();
}

function tbRenderDialog(status) {
  const dlg = $("#tb-dialog");
  if (!dlg.open) return;
  const focused = dlg.contains(document.activeElement) ? document.activeElement : null;
  const focusIndex = [...dlg.querySelectorAll("[data-tbrm]")].indexOf(focused);
  const teams = tbListTeams();
  const prev = $(".tb-status", dlg)?.innerHTML ?? "";
  const items = teams.length
    ? teams.map((tm) => `<div class="tb-item">
        <div class="name">${esc(tm.name)}<small>${esc(tm.group)}</small></div>
        <span class="tb-note">${esc(fmt(t("tbBuildsN"), { n: tm.builds.length }))}${tm.skipped ? `<span class="tb-warn"> · ${esc(fmt(t("tbSkipped"), { n: tm.skipped }))}</span>` : ""}</span>
        <button type="button" class="tb-x" data-tbrm="${esc(tm.path)}" aria-label="${esc(t("tbRemove"))}" title="${esc(t("tbRemove"))}">✕</button>
      </div>`).join("")
    : `<p class="empty">${esc(t("tbEmpty"))}</p>`;
  const off = teams.some((tm) => tm.builds.length) ? "" : " disabled";
  const fitting = tbFittingTeams(), fresh = fitting.filter((f) => !TB.list.includes(f.path)).length;
  const q = S.filter.trim();
  const bulkLabel = fresh ? fmt(t("tbBulk"), { n: fresh }) : fitting.length ? fmt(t("tbBulkAll"), { n: fitting.length }) : t("tbBulkNone");
  dlg.innerHTML = `
    <div class="tb-dlg-head"><h2 id="tb-dlg-title">${tbLinkify(esc(t("tbDlgTitle")))}</h2>
      <button type="button" class="tb-x" data-tbdlg="close" aria-label="${esc(t("tbClose"))}" title="${esc(t("tbClose"))}">✕</button></div>
    <ol class="tb-steps">
      <li>${esc(t("tbStep1"))}</li>
      <li>${esc(t("tbStep2"))} <code>${esc(t("tbPath"))}</code></li>
      <li>${esc(t("tbStep3"))}</li>
    </ol>
    <p class="tb-note">${esc(t("tbHowNote"))}</p>
    <div class="tb-actions tb-bulk">
      <button type="button" data-tbdlg="bulk"${fresh ? "" : " disabled"}>${esc(bulkLabel)}</button>
      <span class="tb-note">${esc(t("tbBulkHelp"))}${q ? " " + esc(fmt(t("tbBulkFilter"), { q })) : ""}</span>
    </div>
    <div class="tb-list">${items}</div>
    <div class="tb-actions">
      <button type="button" class="primary" data-tbdlg="update"${off}>${esc(t("tbUpdate"))}</button>
      <button type="button" data-tbdlg="new"${off}>${esc(t("tbDownloadNew"))}</button>
      <button type="button" data-tbdlg="clear"${teams.length ? "" : " disabled"}>${esc(t("tbClear"))}</button>
    </div>
    <p class="tb-status" role="status">${status ?? prev}</p>
    <p class="tb-note">${esc(t("tbMergeNote"))}</p>
    <p class="tb-note">${esc(t("tbNewNote"))}</p>
    ${tbHeroesHtml()}
    <input type="file" id="tb-file" accept=".json,application/json" hidden>`;
  tbRestoreFocus(dlg, focused, focusIndex);
}

function tbOpenDialog() {
  const dlg = $("#tb-dialog");
  if (!dlg.open) dlg.showModal();
  tbRenderDialog("");
  const a = document.activeElement;           // the empty dialog itself on first open, or a removed element
  if (a === dlg || !dlg.contains(a)) $('[data-tbdlg="close"]', dlg)?.focus();
}

function tbDownload(text) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([text], { type: "application/json" }));
  a.download = "herobuilds.json";
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}

const tbExportable = () => tbListTeams().filter((tm) => tm.builds.length);
const tbStatus = (msg, bad) => tbRenderDialog(`<span class="${bad ? "error" : "ok"}">${esc(msg)}</span>`);

async function tbUpdateFile() {
  const teams = tbExportable();
  if (!teams.length) return;
  if (!window.showOpenFilePicker) { $("#tb-file").click(); return; }
  let handle;
  try {
    [handle] = await window.showOpenFilePicker({
      id: "gwtoolbox-herobuilds",
      types: [{ description: "herobuilds.json", accept: { "application/json": [".json"] } }],
    });
  } catch (err) {
    if (err.name === "AbortError") return;
    $("#tb-file").click();                     // e.g. not allowed in this frame: fall back to a download
    return;
  }
  let w = null;
  try {
    if ((await handle.requestPermission({ mode: "readwrite" })) !== "granted") return;
    const file = tbMerge(tbParse(await (await handle.getFile()).text()), teams);
    w = await handle.createWritable();
    await w.write(tbStringify(file));
    await w.close();
    w = null;
    tbStatus(fmt(t("tbSaved"), { n: file.teambuilds.length, a: teams.length }));
  } catch (err) {
    await w?.abort().catch(() => {});          // drop the unfinished copy; the original file stays as it was
    tbStatus(err.message, true);
  }
}

async function tbOnFilePicked(input) {
  const f = input.files?.[0];
  if (!f) return;
  try {
    const file = tbMerge(tbParse(await f.text()), tbExportable());
    tbDownload(tbStringify(file));
    tbStatus(fmt(t("tbDownloaded"), { n: file.teambuilds.length }));
  } catch (err) {
    tbStatus(err.message, true);
  }
}

// A click on the backdrop (outside the dialog's box) closes it, but only if the press started there too:
// selecting text inside and releasing outside also sends a click to the dialog.
function tbOnBackdrop(e) {
  const dlg = $("#tb-dialog");
  if (e.target !== dlg) return false;
  const r = dlg.getBoundingClientRect();
  return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
}
let tbPressOnBackdrop = false;

function tbOnDialogClick(e) {
  const dlg = $("#tb-dialog");
  if (e.target === dlg) {
    if (tbPressOnBackdrop && tbOnBackdrop(e)) dlg.close();
    return;
  }
  const rm = e.target.closest("[data-tbrm]");
  if (rm) {
    TB.list = TB.list.filter((p) => p !== rm.dataset.tbrm);
    saveTb("list"); tbUpdateBadge(); tbRefreshPanel(); tbRenderDialog("");
    return;
  }
  const act = e.target.closest("[data-tbdlg]")?.dataset.tbdlg;
  if (act === "close") dlg.close();
  else if (act === "update") tbUpdateFile();
  else if (act === "new") {
    const file = tbMerge(null, tbExportable());
    tbDownload(tbStringify(file));
    tbStatus(fmt(t("tbDownloaded"), { n: file.teambuilds.length }));
  } else if (act === "clear") {
    TB.list = [];
    saveTb("list"); tbUpdateBadge(); tbRefreshPanel(); tbRenderDialog("");
  } else if (act === "bulk") {
    const fresh = tbFittingTeams().map((f) => f.path).filter((p) => !TB.list.includes(p));
    TB.list.push(...fresh);
    saveTb("list"); tbUpdateBadge(); tbRefreshPanel();
    tbStatus(fmt(t("tbBulkAdded"), { n: fresh.length }));
  }
}

function tbOnDialogChange(e) {
  const el = e.target;
  if (el.id === "tb-file") { tbOnFilePicked(el); return; }
  if (el.dataset.tbhero) {
    const id = +el.dataset.tbhero;
    const missing = new Set(TB.heroes.missing || []);
    el.checked ? missing.delete(id) : missing.add(id);
    TB.heroes.missing = [...missing];
  } else if (el.dataset.tbmerc) {
    const mercs = TB.heroes.mercs?.slice() ?? Array(8).fill(0);
    mercs[+el.dataset.tbmerc] = +el.value;
    TB.heroes.mercs = mercs;
  } else if ("tbrazah" in el.dataset) {
    TB.heroes.razah = +el.value;
  } else return;
  saveTb("heroes");
  tbRefreshPanel();
  tbRenderDialog("");
}

// Folders renamed since the settings were saved (data/renames.json): move their slot settings and
// export-list entries to the new path once, so a rename doesn't silently drop them.
function tbMigrate() {
  if (!S.renames) return;
  let cfgMoved = false, listMoved = false;
  for (const path of Object.keys(TB.cfg)) {
    const to = movedPath(path);
    if (to === path) continue;
    if (!TB.cfg[to]) TB.cfg[to] = TB.cfg[path];
    delete TB.cfg[path];
    cfgMoved = true;
  }
  const list = [];
  for (const path of TB.list) {
    const to = movedPath(path);
    if (to !== path) listMoved = true;
    if (!list.includes(to)) list.push(to);
  }
  TB.list = list;
  if (cfgMoved) saveTb("cfg");
  if (listMoved) saveTb("list");
}

function tbInit() {
  tbMigrate();
  const main = $("#main"), dlg = $("#tb-dialog");
  main.addEventListener("change", tbOnPanelChange);
  main.addEventListener("click", tbOnPanelClick);
  main.addEventListener("toggle", (e) => {
    if (e.target.matches?.("details.tb-help")) TB.helpOpen = e.target.open;  // kept across re-renders
    if (!e.target.matches?.("details.tb")) return;
    TB.open = e.target.open;
    save("toolbox.open", TB.open ? "1" : "0");
  }, true);
  $("#tb-open").addEventListener("click", tbOpenDialog);
  dlg.addEventListener("pointerdown", (e) => { tbPressOnBackdrop = tbOnBackdrop(e); });
  dlg.addEventListener("click", tbOnDialogClick);
  dlg.addEventListener("change", tbOnDialogChange);
  dlg.addEventListener("toggle", (e) => { if (e.target.matches?.(".tb-heroes")) TB.heroesOpen = e.target.open; }, true);
  $("#lang-toggle").addEventListener("click", () => { tbUpdateBadge(); tbRenderDialog(); });
  // Another tab changed the export list, heroes or slots: pick that up instead of overwriting it later.
  window.addEventListener("storage", (e) => {
    if (e.key !== null && !/^gwtv\.toolbox\.(cfg|list|heroes)$/.test(e.key)) return;   // not "open": that's per tab
    tbLoadStored();
    tbMigrate();
    tbUpdateBadge(); tbRefreshPanel(); tbRenderDialog();
  });
  tbUpdateBadge();
}
