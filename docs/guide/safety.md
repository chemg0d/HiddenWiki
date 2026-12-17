# An toàn & dữ liệu

## Đọc trước khi bật

HiddenDisplay không phải app của Riot. Không ai bảo đảm bạn không bị ban, không ai bảo đảm FPS tăng, và cũng không có gì bảo đảm lần nào cũng khôi phục sạch. Cứ đọc điều khoản Riot hiện hành, rồi tự quyết định.

| Tính năng | Cân nhắc cái này |
| --- | --- |
| Mods | Sửa file game thật; phải để app chạy đến khi khôi phục xong. |
| True Stretch | Đổi desktop, Hz, có khi tắt luôn màn hình một lúc. |
| Potato / Giảm đồ hoạ | Đổi thiết lập NVIDIA và tạm chặn quyền đọc file driver; app khác cũng bị ảnh hưởng. |
| FPS | Vài thay đổi Windows/power plan ở lại sau khi thoát game. |
| Tự chọn/khoá tướng | Đặt sai là khoá nhầm tướng thật. |
| Discord | Người khác thấy được game, nhạc, cả lời bạn đang nghe. |

## Giữ kín tài khoản

Lưu acc thì **`config.json` cạnh `HiddenDisplay.exe`** sẽ có username, mật khẩu, mã nhận diện acc và PIN LAN — tất cả dạng chữ thường, không mã hoá.

- Đừng gửi file này để nhờ sửa lỗi.
- Đừng đưa nguyên thư mục app cho ai sau khi đã lưu acc.
- Máy dùng chung thì để trống mật khẩu, tự gõ mỗi lần.
- Sao lưu ở chỗ riêng. Chụp ảnh app cũng nhớ che tên acc, PIN với QR.

## Tìm dữ liệu trên máy

Nhấn **Win + R**, dán đường dẫn, Enter:

| Cần gì | Đường dẫn |
| --- | --- |
| Nhật ký, dữ liệu tải, bản sao lưu | `%LOCALAPPDATA%\HiddenDisplay\` |
| Nhật ký để gửi báo lỗi | `%LOCALAPPDATA%\HiddenDisplay\hiddendisplay.log` |
| Cấu hình game — chỉ mở khi cần hỗ trợ | `%LOCALAPPDATA%\VALORANT\Saved\Config\` |

Chưa biết game đã khôi phục xong chưa thì đừng xoá thư mục sao lưu.

## Internet và LAN

Tải/cập nhật đi qua GitHub, đăng nhập cần Riot, Tier List/lineup và lời nhạc cần dịch vụ ngoài. Nguồn nào chết thì chỉ tính năng đó thiếu dữ liệu, không phải app hỏng.

Chỉ bật LAN trên Wi-Fi bạn tin. Đừng mở cổng ra Internet, đừng gửi link có PIN. Website này không bao giờ hỏi mật khẩu Riot hay Discord của bạn.

## Dùng sao cho dễ gỡ

1. Kiểm tra nguồn tải. Đừng tắt bảo vệ Windows ào ào.
2. Ghi lại setting gốc, thử từng tính năng một, ngoài trận.
3. Thoát game trước, chờ nhật ký khôi phục xong rồi mới thoát app.
4. Lỗi thì dừng tính năng đó, giữ lại đoạn nhật ký liên quan.
5. Đừng xoá DLL, bản sao lưu hay cả cấu hình game để "reset".

## Muốn gỡ app

Thoát game, xác nhận file Mods và màn hình đã về bình thường, tắt mấy nút áp dụng khi Play.

Xoá app không trả lại mọi thứ đã đổi. Kiểm tra lại đồ hoạ trong game, chế độ nguồn Windows, capture và NVIDIA nếu từng dùng. Giữ bản sao lưu cho tới khi chắc không cần phục hồi nữa.
