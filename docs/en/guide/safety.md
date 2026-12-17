# Safety & data

## Before enabling features

HiddenDisplay is not an official Riot app. There is no guarantee of ban safety, higher FPS or successful recovery in every case. Read current Riot terms and only use features whose risks you accept.

| Feature | What to consider |
| --- | --- |
| Mods | Changes game files; leave the app running for restoration after play. |
| True Stretch | Can change desktop/refresh rate and temporarily disable screens. |
| Potato graphics | Changes NVIDIA settings and temporary driver-file access; other apps can be affected. |
| FPS | Some Windows/power-plan changes remain after game exit. |
| Auto-pick/lock | Incorrect choices may lock an unwanted agent. |
| Discord | Can reveal game, song or lyric activity to others. |

## Keep credentials private

**`config.json` beside `HiddenDisplay.exe`** may contain unencrypted usernames, passwords, account identifiers and LAN PINs.

Do not send it for support or share the whole app folder after saving accounts. On shared PCs, consider leaving passwords blank. Back up privately and redact account names, PINs and QR codes from screenshots.

## Find local data when needed

Press **Win + R**, paste the path and Enter:

| You need | Path |
| --- | --- |
| App logs, downloads and backups | `%LOCALAPPDATA%\HiddenDisplay\` |
| Support log | `%LOCALAPPDATA%\HiddenDisplay\hiddendisplay.log` |
| Game settings, only when needed for support | `%LOCALAPPDATA%\VALORANT\Saved\Config\` |

Do not remove backups before you know the game has been restored.

## Internet and LAN

Downloads/updates use GitHub; game sign-in needs Riot; tier/lineup/lyrics features use external services. A missing source may affect only that feature.

Use LAN access only on trusted Wi-Fi. Do not expose the port to the Internet or share PIN URLs. This guide website does not need your Riot or Discord password.

## Keep changes manageable

1. Verify downloads rather than broadly disabling Windows protection.
2. Record old settings; test one feature at a time outside matches.
3. Exit the game first and wait for restoration before closing the app.
4. Stop a failing feature and preserve relevant logs.
5. Do not delete DLLs, backups or all game settings to “reset”.

## Remove the app

Exit the game and confirm game files/displays have returned to normal. Disable apply-on-Play before using the app again.

Deleting the app does not revert every change. Review game graphics, Windows power/capture options and NVIDIA settings you used. Keep backups until sure no recovery is needed.
