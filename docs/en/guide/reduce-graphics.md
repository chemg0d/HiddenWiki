# Potato / Reduce graphics

**Open: OTHER → Reduce graphics (NVIDIA).**

This is where you try a potato-style image. Unlike Game Config Low Settings on the FPS page, it also changes NVIDIA settings for the game.

## Can your PC use it?

The app lists **GTX 1x and RTX** support, not every NVIDIA model. Run as administrator and launch VALORANT normally at least once beforehand.

If it cannot find NVIDIA's game settings, launch through Riot Client once, exit and retry.

## Try a preset

1. Close VALORANT.
2. Choose **Low, Medium, High, ValoCraft :)** or **Super ValoCraft**.
3. Start with Low rather than an extreme preset if this is your first test.
4. Click Test to check saving NVIDIA settings.
5. Enable **Apply when pressing PLAY VALORANT**.
6. Press Play and inspect the image in practice before queuing.

**Test does not open the game to preview the effect.** It is not read-only: driver settings may already be saved. Check the actual game image afterward.

::: warning Super ValoCraft and scopes
The app warns of a bug with weapons such as Marshal or Operator: scoping can cover the screen in a single color. Stop using that preset if it happens and try a milder one outside matches.
:::

## Before enabling

During launch, this feature may temporarily change access to NVIDIA's `nvapi64.dll` driver file. Other programs under the same Windows account can be affected. The app attempts to restore access, but a crash may leave a problem behind.

Do not use it if you cannot accept this change. Higher FPS and stable visuals across game updates are not guaranteed.

## Return to normal

1. Exit the game.
2. Disable apply-on-Play so the app will not reapply it.
3. To restore NVIDIA defaults, inspect **NVIDIA Control Panel → Manage 3D settings → Program Settings** for VALORANT.

Resetting the profile also removes previous custom NVIDIA settings. Turning off the app's toggle does not recover every old value.

After a crash, reopen HiddenDisplay as administrator and check recovery messages if other NVIDIA programs have problems. If unresolved, [request help](./about.md); do not delete DLLs or follow unverified system-permission repair commands.
