# Dò thư mục game

**Vào: KHỞI ĐỘNG / LAUNCH → mục THƯ MỤC GAME.**

Đây là chỗ đầu tiên bạn nên xem sau khi mở app. App cần biết VALORANT nằm ở đâu để làm mấy việc sau: chép file máu, xoá logo VNG, lấy đường dẫn `VALORANT-Win64-Shipping.exe` cho Stretch, và tìm lại đúng chỗ để trả file gốc khi bạn thoát game.

Sai thư mục ở đây thì mấy phần kia cũng sai theo, nên đừng bỏ qua bước này.

## Bấm Tự động dò

1. Mở trang **KHỞI ĐỘNG**.
2. Bấm **Tự động dò / Auto-Detect**.
3. Nhìn dòng trạng thái ngay dưới ô đường dẫn, và xem **NHẬT KÝ** bên phải.

App dò lần lượt theo thứ tự này, gặp cái nào đúng thì lấy luôn:

| Nguồn | Là gì |
| --- | --- |
| `RiotClientInstalls.json` | File Riot Client ghi lúc cài game, nằm trong `C:\ProgramData\Riot Games\`. |
| `product_settings.yaml` | Metadata của Riot cho `valorant.live`, cũng trong `ProgramData`. |
| Registry Uninstall | Khoá gỡ cài đặt của Windows, bản 64-bit và WOW6432Node. |
| Đường dẫn quen thuộc | Quét các ổ cứng cố định ở vài chỗ hay cài, ví dụ `C:\Riot Games\VALORANT`. |

Một đường dẫn chỉ được tính là đúng khi bên trong nó có `ShooterGame\Content\Paks`. Không có thư mục đó thì app bỏ qua và thử nguồn kế tiếp.

Nếu tìm ra, nhật ký ghi **Đã dò qua** kèm nguồn và đường dẫn. Nếu không, bạn thấy **Không tự dò được — hãy chọn thư mục thủ công** và một hộp báo lỗi.

## Riot Client cũng được dò luôn

Cùng một lần bấm, app tìm thêm `RiotClientServices.exe` và lưu lại. Dòng Riot Client hiện **Đã tìm thấy Riot Client** màu xanh, hoặc **Không tìm thấy Riot Client — nhấn Chọn để tìm** màu đỏ.

Thiếu Riot Client thì nút Play không chạy được, nên sửa dòng này trước khi thử bật mấy tính năng khác.

## Tự dò không ra thì chọn tay

1. Bấm **Chọn / Browse**.
2. Trỏ tới thư mục cài VALORANT, thường là `C:\Riot Games\VALORANT` hoặc `...\Riot Games\VALORANT\live`.
3. Xem dòng trạng thái: xanh là nhận, đỏ là sai chỗ.

Đường dẫn bạn tự chọn được ghi đè lên kết quả dò và lưu vào `config.json`, nên lần sau mở app vẫn còn. Muốn quay lại để app tự dò thì xoá trống ô đường dẫn.

Riot Client không tự dò ra thì bấm **Chọn** cạnh dòng Riot Client và trỏ tới file `RiotClientServices.exe`.

## Vì sao nó liên quan tới Mods máu cam

File máu và file logo VNG được chép vào chính thư mục `Paks` mà trang này tìm ra. Cụ thể:

- Bật **Thêm file máu + Xoá logo VNG** rồi bấm Play, app mới chép file vào `Paks`. Không có đường dẫn đúng thì nó dừng ngay và báo **Không tìm thấy thư mục game**.
- Trước khi chép, app sao lưu file gốc vào `%LOCALAPPDATA%\HiddenDisplay\.originals_backup`. Khi bạn thoát game, nó dùng đúng thư mục `Paks` đó để trả file về.
- Nên nếu bạn đổi ổ cài game giữa chừng mà không bấm **Tự động dò** lại, lần Play sau app sẽ tìm file ở chỗ cũ, không thấy, và Mods không chạy.

Nói ngắn: dò đúng thư mục là điều kiện để Mods hoạt động và để trả file về đúng chỗ. Chi tiết cách dùng Mods nằm ở [Mods & máu cam](./mods.md).

## App có đụng vào game khi dò không?

Không. Phần dò chỉ đọc file cấu hình, registry và tên thư mục. Nó không mở tiến trình game, không quét process, không sờ vào `VALORANT-Win64-Shipping.exe`. Cũng không tự bật game.

## Dò ra rồi mà vẫn lỗi

- Đường dẫn xanh nhưng Play báo **Không tìm thấy thư mục game**: kiểm tra bạn có đang trỏ vào thư mục cha đúng không, và trong đó có `ShooterGame\Content\Paks` chưa.
- Chuyển ổ hoặc cài lại game: bấm **Tự động dò** lại, đừng để đường dẫn cũ.
- Bấm dò mà không thấy gì thay đổi: xem **NHẬT KÝ**, mỗi nguồn dò đều ghi một dòng riêng.
- Nhiều ổ cứng, game nằm ở ổ phụ: app có quét ổ cố định, nhưng ổ gắn ngoài hoặc ổ mạng thì không. Chọn tay trong trường hợp đó.
- Vẫn không được: [gửi lỗi](./about.md), nhớ che tên tài khoản Windows trong đường dẫn nếu có.
