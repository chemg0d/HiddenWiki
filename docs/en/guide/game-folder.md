# Game folder detection

**Open: LAUNCH → GAME FOLDER.**

This is the first thing to check after opening the app. HiddenDisplay needs to know where VALORANT lives before it can do anything else: copy blood files, remove the VNG logo, hand the Stretch code a path to `VALORANT-Win64-Shipping.exe`, and put the original files back when you quit the game.

A wrong path here breaks everything downstream, so don't skip it.

## Press Auto-Detect

1. Open **LAUNCH**.
2. Click **Auto-Detect**.
3. Read the status line under the path box and the **LOG** on the right.

The app tries these in order and keeps the first one that works:

| Source | What it is |
| --- | --- |
| `RiotClientInstalls.json` | Written by the Riot Client installer, inside `C:\ProgramData\Riot Games\`. |
| `product_settings.yaml` | Riot metadata for `valorant.live`, also under `ProgramData`. |
| Uninstall registry | The Windows uninstall keys, both 64-bit and WOW6432Node. |
| Common install paths | A scan of common layouts on every fixed drive, such as `C:\Riot Games\VALORANT`. |

A path only counts if it actually contains `ShooterGame\Content\Paks`. Without that folder the app moves on to the next source.

On success the log shows **Auto-detected via** with the source and path. On failure you get **Auto-detect failed — pick the folder manually** plus an error dialog.

## Riot Client is detected too

The same click also finds `RiotClientServices.exe` and saves it. The Riot Client row turns green with **Riot Client found**, or red with **Riot Client not found — click Browse to locate**.

Play cannot work without Riot Client, so fix that row before enabling anything else.

## Pick the folder by hand

1. Click **Browse**.
2. Point at the VALORANT install folder, usually `C:\Riot Games\VALORANT` or `...\Riot Games\VALORANT\live`.
3. Check the status line: green means it was accepted, red means wrong folder.

A manually chosen path overrides detection and is saved to `config.json`, so it survives restarts. Clear the box to let the app detect again.

If Riot Client is not found, click **Browse** next to its row and select `RiotClientServices.exe`.

## Why this matters for the blood mods

The blood and VNG-logo files are copied into the exact `Paks` folder found here:

- With **Add Blood Files + Remove VNG Logo** enabled, files are only copied during Play. No valid path means the app stops and reports **Game Paks folder not found**.
- Before copying, originals are backed up to `%LOCALAPPDATA%\HiddenDisplay\.originals_backup`. On game exit, the same `Paks` path is used to restore them.
- If you move the game to another drive and don't run **Auto-Detect** again, the next Play looks in the old place, finds nothing, and the mods don't apply.

In short: correct detection is what makes the mods work and what makes the restore land in the right folder. Usage details are in [Mods & orange blood](./mods.md).

## Does detection touch the game?

No. It only reads config files, the registry and folder names. It never opens a game process, never enumerates processes and never touches `VALORANT-Win64-Shipping.exe`. It does not launch the game either.

## Detected but still failing

- Green path, but Play says **Game Paks folder not found**: make sure you pointed at the right parent folder and that `ShooterGame\Content\Paks` exists inside it.
- Moved or reinstalled the game: click **Auto-Detect** again instead of keeping the old path.
- Nothing happens when you click: check **LOG**; every source logs its own line.
- Multiple drives, game on a secondary one: fixed drives are scanned, but removable and network drives are not. Pick manually in that case.
- Still stuck: [send a report](./about.md), and hide your Windows username inside the path first.
