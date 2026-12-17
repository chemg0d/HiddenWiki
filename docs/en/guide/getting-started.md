# Install & start

This guide is for the downloaded Windows app, **`HiddenDisplay.exe`**. You do not need Python, Node.js or the source code.

## Before opening

Use Windows 11 with VALORANT and Riot Client already installed. Make sure the game launches normally through Riot Client, then close it for initial setup. You need permission to **Run as administrator**.

Not every feature needs NVIDIA. Stretch 1.45 and Reduce graphics have their own GPU requirements.

## Download and open

1. Download from [HiddenDisplay Releases](https://github.com/chemg0d/HiddenDisplay/releases).
2. Extract any `.zip` into its own folder. Do not run directly inside the archive viewer.
3. Open `HiddenDisplay.exe`; keep accompanying files if the package contains them.
4. Verify the file source before approving Windows administrator access.
5. If **Select Language / Chọn ngôn ngữ** appears, choose English or Vietnamese.
6. Read the welcome message and select **Got it** if shown.

::: warning Security warning?
Do not disable Defender just to open the app. Verify the download, scan it and [ask for help](./about.md) if the warning is unexplained.
:::

## Find your way around

If the left sidebar only shows icons, click the **three-line menu in the upper-left corner** to see page names.

| Page | What you use it for |
| --- | --- |
| **LAUNCH** | VALORANT folder and Riot Client path. |
| **MODS** | Blood files, VNG logo, orange/yellow blood and corpses. |
| **FPS** | Low settings, priority and Windows options. |
| **STRETCH** | Stretch method and resolution. |
| **OTHER** | Potato graphics, E-date, Tier List, Lineups and crosshairs. |
| **SETTINGS** | Language, Discord and app information. |

Accounts, **PLAY VALORANT** and **LOG** are in the right panel.

![HiddenDisplay 2.6.1 launch page in Vietnamese: game paths on the left, accounts and Play on the right.](/images/launch-vi.png)

*Captured from the Windows 2.6.1 app using Vietnamese; the log has been redacted.*

## First game

1. In LAUNCH, click **Auto-Detect**. If it fails, **Browse** to your VALORANT installation. See [Game folder detection](./game-folder.md) for what it checks and why it matters for the mods.
2. Check that Riot Client is found; otherwise Browse to `RiotClientServices.exe`.
4. Leave advanced features and **Apply when pressing PLAY VALORANT** toggles off for this test.
5. Press Play once and complete Riot sign-in/MFA if asked.
6. Wait for the game or an error message. Read the final log line instead of repeatedly pressing Play.

**Ready:** the game opens normally from the app. Try [True Stretch](./stretch.md), [potato graphics](./reduce-graphics.md) or [crosshairs](./crosshair.md) next, one feature at a time.

## Next time

Your choices are saved. Change language under SETTINGS → Language or [add accounts](./accounts.md).

When an update is offered, save your work and preferably update with the game closed. Keep `config.json` if you want your saved preferences/accounts; it is private and should not be shared.
