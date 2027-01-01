<script setup>
import { withBase } from 'vitepress'
</script>

# True Stretch

True Stretch đổi màn hình sang độ phân giải bạn chọn khi chơi VALORANT và khôi phục độ phân giải ban đầu khi kết thúc phiên.

![Các nút chọn độ phân giải, Test và Khôi phục của True Stretch](/images/controls/vi/stretch.png)

## Đổi độ phân giải khi đang trong trận

Hai nút dưới đây dùng được khi bạn đã bật **Áp dụng khi PLAY** cho True Stretch và mở game bằng **PLAY VALORANT**.

### Áp dụng trong game

Nút này đổi độ phân giải hiện tại sang mức đang chọn trong ô **Độ phân giải có trên máy**. Ví dụ, bạn vào trận ở **1440 × 1080 (4:3)** và muốn chuyển sang **1920 × 1080 (16:9)**. Hãy nhấn **Alt + Tab** về HiddenDisplay, chọn **1920 × 1080** trong danh sách rồi bấm **Áp dụng trong game**. Bạn có thể làm tương tự với bất kỳ độ phân giải nào có trong danh sách.

### Chuyển Original / Detected

Nút này chuyển nhanh qua lại giữa độ phân giải màn hình trước khi mở game (**Original**) và mức bạn chọn trong HiddenDisplay (**Detected**). Ví dụ, màn hình ban đầu ở **1920 × 1080 (16:9)** và bạn chọn **1440 × 1080 (4:3)** để chơi. Khi đang ở 1440 × 1080, bấm **Chuyển Original / Detected** một lần để về 1920 × 1080. Bấm lần nữa để trở lại 1440 × 1080.

## Hướng dẫn Fix viền đen ở trên và dưới

<video controls playsinline preload="metadata" style="width: 100%; height: auto" :src="withBase('/videos/true-stretch-black-bars.mp4')" aria-label="Video hướng dẫn sửa viền đen ở trên và dưới trong VALORANT"></video>

<small>Video được quay trên HiddenDisplay v2.3.0. Cách sửa viền đen trong bản 3.0 cũng tương tự.</small>

1. **Trong HiddenDisplay**, chọn độ phân giải gốc của màn hình, chẳng hạn **1920 × 1080** cho màn Full HD hoặc **2560 × 1440** cho màn 2K, rồi bấm **Áp dụng trong game**.
2. **Trong VALORANT**, mở cài đặt video, chuyển **Display Mode** sang **Fullscreen**. Nếu chỉnh được **Aspect Ratio Method**, chọn **Fill**, rồi bấm **Apply**.
3. Chuyển **Display Mode** sang **Windowed Fullscreen**. Kiểm tra **Aspect Ratio Method** đang là **Fill** rồi mới bấm **Apply**.
4. **Alt + Tab** về HiddenDisplay, chọn lại độ phân giải bạn muốn stretch rồi bấm **Áp dụng trong game**.

::: tip Với màn hình tần số quét cao
Sau trận gặp lỗi viền đen, hãy chuyển về độ phân giải gốc **trước khi thoát game**, rồi mở lại VALORANT. Cách này giúp bạn tránh phải chỉnh lại màn hình thủ công ngoài desktop.
:::
