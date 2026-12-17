# Cài đặt & bắt đầu

Bạn đang cầm file `HiddenDisplay.exe`. Không cần cài Python, không cần Node.js, cũng chẳng phải tải mã nguồn về build.

## Chuẩn bị trước

- Windows 11, máy đã có VALORANT và Riot Client.
- Mở thử game từ Riot Client một lần cho chắc là nó chạy bình thường.
- Tắt VALORANT trước khi thiết lập lần đầu.
- Chạy app bằng quyền admin. Thiếu quyền này thì vài chức năng sẽ im lặng không làm gì.

Không có NVIDIA vẫn dùng được gần hết app. Chỉ **1.45 Method** và **Giảm đồ họa (NVIDIA)** là cần card NVIDIA thật.

## Tải và mở

1. Tải ở [trang Releases](https://github.com/chemg0d/HiddenDisplay/releases).
2. File `.zip` thì giải nén ra một thư mục riêng. Đừng chạy thẳng trong cửa sổ xem nén, dễ thiếu file đi kèm.
3. Mở `HiddenDisplay.exe` trong thư mục vừa giải nén. Gói tải có nhiều file thì giữ nguyên cả cụm.
4. Windows hỏi quyền admin thì đồng ý — nhưng chỉ sau khi bạn đã kiểm tra file tải từ đúng nguồn.
5. Hiện **Select Language / Chọn ngôn ngữ** thì chọn **Tiếng Việt** hoặc **English**.
6. Có thông báo chào mừng thì đọc rồi bấm **Đã hiểu / Got it**.

::: warning Windows chặn file?
Đừng tắt Defender chỉ để mở app. Kiểm tra lại nguồn tải, quét file trước. Không chắc thì [hỏi trước khi chạy](./about.md).
:::

## Tìm đường trong cửa sổ

Thanh bên trái chỉ hiện icon? Bấm nút **ba gạch ở góc trên bên trái** là nó xổ tên các mục ra.

Dưới đây là tên tiếng Việt kèm tiếng Anh, để bạn khỏi phải đổi ngôn ngữ qua lại:

| Mục | Dùng để làm gì |
| --- | --- |
| **KHỞI ĐỘNG / LAUNCH** | Chỉ đường tới thư mục VALORANT và Riot Client. |
| **TINH CHỈNH / MODS** | File máu, logo VNG, máu cam/vàng, xoá xác. |
| **TỐI ƯU FPS / FPS** | Hạ setting, priority, chỉnh Windows. |
| **TRUE STRETCH / STRETCH** | Chọn kiểu stretch và độ phân giải. |
| **KHÁC / OTHER** | Potato graphic, E-date, Tier List, Lineup, tâm ngắm. |
| **Cài đặt / SETTINGS** | Ngôn ngữ, Discord, thông tin app. |

Tài khoản, nút **CHƠI VALORANT / PLAY VALORANT** và **NHẬT KÝ / LOG** nằm ở bảng bên phải.

![Trang khởi động HiddenDisplay 2.6.1: đường dẫn game bên trái, tài khoản và nút Chơi bên phải.](/images/launch-vi.png)

*Ảnh chụp từ bản Windows 2.6.1, giao diện tiếng Việt; phần nhật ký đã che.*

## Vào game lần đầu

1. Qua **KHỞI ĐỘNG**, bấm **Tự động dò / Auto-Detect**. Không ra thì bấm **Chọn / Browse** và trỏ tay vào thư mục VALORANT. Chi tiết ở [Dò thư mục game](./game-folder.md).
2. Nhìn dòng Riot Client. Chưa xanh thì bấm **Chọn** cạnh đó, tìm `RiotClientServices.exe`.
3. Lần này để hết mấy nút nâng cao và **Áp dụng khi bấm CHƠI VALORANT** ở trạng thái tắt.
4. Bấm **CHƠI VALORANT** đúng một lần. Riot hỏi đăng nhập hay mã xác thực thì làm theo.
5. Chờ game lên. Có lỗi thì đọc dòng cuối trong **NHẬT KÝ**, đừng bấm Play liên tục.

**Xong khi:** game lên được bình thường bằng nút Play. Từ đây thử từng thứ một, mỗi lần một tính năng — [True Stretch](./stretch.md), [Potato graphic](./reduce-graphics.md), [tâm ngắm](./crosshair.md).

## Lần sau có phải làm lại?

Không. App nhớ lựa chọn của bạn. Đổi ngôn ngữ ở **SETTINGS → Language**, thêm tài khoản thì xem [Tài khoản & Play](./accounts.md).

Có bản cập nhật thì để lúc game đã thoát rồi cập nhật. `config.json` giữ tài khoản và lựa chọn của bạn — đừng xoá, cũng đừng gửi nguyên file này cho ai.
