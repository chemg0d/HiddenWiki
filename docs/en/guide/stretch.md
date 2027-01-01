<script setup>
import { withBase } from 'vitepress'
</script>

# True Stretch

True Stretch switches your display to the resolution you choose for VALORANT and restores the original resolution when the session ends.

![Resolution selection, Test and Restore controls in True Stretch](/images/controls/en/stretch.png)

## Change resolution during a match

These two controls are available after you enable **Apply on PLAY** for True Stretch and start the game with **PLAY VALORANT**.

### Apply in game

This button switches the current resolution to the one selected under **Available display resolutions**. For example, if you started a match at **1440 × 1080 (4:3)** and want **1920 × 1080 (16:9)**, press **Alt + Tab** to return to HiddenDisplay, select **1920 × 1080**, then click **Apply in game**. The same steps work for any resolution in the list.

### Switch Original / Detected

This button toggles between the display resolution you used before launching the game (**Original**) and the resolution selected in HiddenDisplay (**Detected**). For example, if your desktop was at **1920 × 1080 (16:9)** and you selected **1440 × 1080 (4:3)** for the match, click **Switch Original / Detected** once while playing at 1440 × 1080 to return to 1920 × 1080. Click it again to switch back to 1440 × 1080.

## Fix black bars at the top and bottom

<video controls playsinline preload="metadata" style="width: 100%; height: auto" :src="withBase('/videos/true-stretch-black-bars.mp4')" aria-label="Video guide to removing black bars at the top and bottom in VALORANT"></video>

<small>This video was recorded with HiddenDisplay v2.3.0. The steps for fixing black bars are similar in version 3.0.</small>

1. **In HiddenDisplay**, select your monitor’s native resolution, such as **1920 × 1080** for Full HD or **2560 × 1440** for a 1440p display, then click **Apply in game**.
2. **In VALORANT**, open the video settings and set **Display Mode** to **Fullscreen**. If **Aspect Ratio Method** is selectable, choose **Fill**, then click **Apply**.
3. Switch **Display Mode** to **Windowed Fullscreen**. Make sure **Aspect Ratio Method** is set to **Fill** before clicking **Apply**.
4. Press **Alt + Tab** to return to HiddenDisplay, select the stretched resolution you want, and click **Apply in game**.

::: tip High refresh rate monitors
After a match affected by black bars, switch back to the native resolution **before exiting the game**, then relaunch VALORANT. This helps avoid having to adjust the display manually on the desktop.
:::
