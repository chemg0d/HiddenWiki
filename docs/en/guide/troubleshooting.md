# Troubleshooting & FAQ

Read the last **LOG** line before retrying. Change one thing at a time so you know what helped.

## Play does not open the game

1. Exit an existing VALORANT instance.
2. Check the game folder and Riot Client status under LAUNCH.
3. Try Riot Client directly. If that also fails, solve the Riot/game issue first.
4. Turn off Mods and the FPS, Stretch and Reduce graphics apply-on-Play toggles.
5. Retry once and complete sign-in/MFA when asked.

Avoid repeated Play requests or multiple launches. Share the relevant error line only after redacting private details.

## Auto-login does not fill the form

Check the account, credentials and administrator access. Keep Riot Client in front and avoid typing/switching windows during entry. If needed, disable auto-login and sign in manually. Never send your password for troubleshooting.

## Freesize opens then closes the game

A new account on this PC may need initial settings preparation. Wait and follow the app's message. If it keeps repeating, stop and report it; do not delete all VALORANT profiles.

## Display resolution did not return

Exit the game and leave HiddenDisplay open for restoration. If the desktop is visible:

1. Open **Windows Settings → System → Display**.
2. Check the selected screen, Extend mode and primary display.
3. Restore the old resolution and check Hz under Advanced display.
4. If a Windows mode-change confirmation is visible but the image is unclear, let its revert timer expire instead of accepting.

That Windows timer does not cover every app change. For prolonged loss of image, stop clicking Test/Play blindly and recover through Windows/driver tools with local help.

## Blood is still orange

Check the correct toggle, completed downloads and launching through HiddenDisplay. To restore mature content, enter the lobby and use Repair Orange/Yellow Blood, not Enable Orange/Yellow Blood. [See Mods](./mods.md).

If settings will not save, a settings file may be read-only. Close the game and back it up before inspecting it; do not delete all settings.

## Crash during Mods: unsure files restored

Exit the game. Preserve `%LOCALAPPDATA%\HiddenDisplay\.originals_backup` and logs. Do not delete backups or copy game files from other sources.

If restoration remains unconfirmed, stop using Mods and ask for help. Riot Client repair may be needed before another game.

## Potato effect missing / scope bug

Check NVIDIA support and apply-on-Play. Test success does not prove a visual change. Stop Super ValoCraft if scoping causes the warned color-fill bug; try a milder preset outside matches. [Full guide](./reduce-graphics.md).

After a crash with NVIDIA file-access issues, exit the game and reopen HiddenDisplay as administrator to attempt recovery. Do not delete DLLs.

## Phone cannot open E-date

Check same Wi-Fi, LAN enabled, correct PIN and a fresh QR after PIN changes. Guest networks may isolate devices; check Private-network firewall permissions. Do not open Internet ports as a workaround.

## Empty Tier List / lineups

Tier List needs map detection; lineups need the correct agent/map. Check Internet and retry later if the source lacks data. Local lineup files remain an option.

## Saved crosshair has not changed

Confirm Save to game succeeded and restart VALORANT. Editing only the virtual overlay will not change the real game crosshair. [Compare the tools](./crosshair.md).

## Missing Discord activity / app still running after close

See [Discord & settings](./discord.md) for Activity settings and system-tray behavior.

## Need help?

Do not send the entire app folder. Prepare your version, steps and a redacted log excerpt, then ask in the [HiddenDisplay Discord](https://discord.com/invite/qyazsuHkk5). [Report template](./about.md).
