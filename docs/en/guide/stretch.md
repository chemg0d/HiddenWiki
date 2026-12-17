# True Stretch

**Open: STRETCH.** Choose a method and resolution, then launch through the app's Play button.

::: warning Test before you queue
Displays may blink, briefly lose signal or have secondary screens disabled. Record your normal resolution, refresh rate and primary screen first. Do not test for the first time in a ranked match.
:::

## Pick a method

| Name in the list | When to choose it |
| --- | --- |
| **Freesize** | Pick an available Windows resolution and change with match state. Read the multi-monitor notes below. |
| **1.45 Method (NVIDIA Only)** | Use one of the listed 1.45 targets with NVIDIA. Create the resolution first. |
| **.ini Method (NVIDIA/AMD) -Outdated-** | Older method. Outdated is a warning, not a guarantee it still works with your game version. |

No method is guaranteed on every GPU/display.

## Use Freesize

1. Close VALORANT and select Freesize.
2. Read the E-date Enhancer prompt. Auto-lock is not required just to use Stretch.
3. Select the resolution.
4. If a mode you created is missing, click Refresh.
5. Enable **Apply when pressing PLAY VALORANT** and press Play.
6. Wait for the game and match state. The resolution may not change in the lobby.

**Multiple displays:** secondary screens may turn off before the game opens. The primary can also be interrupted about 10 seconds after startup. Keep HiddenDisplay running; after game exit it attempts to restore your displays.

**In a match:** stretching has a delay of roughly 10 seconds after Ingame detection. Returning from a match is not instantaneous either.

**New account:** allow the initial open/close and settings preparation to finish. Press Play again only if asked.

### Missing your resolution?

**Add-res (NVIDIA Support)** opens NVIDIA Control Panel. Create a mode your display/driver accepts, then return and Refresh. Never force a rejected mode.

## Use 1.45

Create a suitable target in NVIDIA Control Panel first:

| Target | App hint |
| --- | --- |
| **2088 × 1440** | 2K monitor |
| **1568 × 1080** | Full HD monitor |
| **1440 × 992** | Alternative if supported |
| **1280 × 882** | Alternative if supported |

Choose 1.45 Method, select your created mode, enable apply-on-Play and launch from HiddenDisplay. Display changes happen after game startup, not necessarily at the moment you click.

## Switch while playing

Check **Original / Detect / Current Resolution** while the game runs. When original and detected differ, a switch button lets you move between them.

For Freesize, click **Click here to set the shortcut key**. Read **Current shortcut** instead of assuming a default. Capture up to three ordinary keys in order, with Ctrl/Shift/Alt/Win if wanted. Enter saves and Esc cancels.

Freesize's separate **Apply** button can change the desktop immediately while the game runs. It is not the toggle for future launches.

## Test and stop

**Test can change the real display**, not just show a preview. Use it outside matches and be prepared to restore your old settings.

Disable apply-on-Play for future games. For the active session, exit the game normally and wait for restoration. If the display does not return correctly, follow [Troubleshooting](./troubleshooting.md).
