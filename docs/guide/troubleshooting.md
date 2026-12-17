# Khắc phục lỗi & FAQ

Trước khi thử lại, đọc dòng cuối trong **NHẬT KÝ / LOG**. Mỗi lần chỉ đổi một thứ, mới biết cái nào có tác dụng.

## Bấm Play mà game không lên

1. VALORANT đang chạy thì thoát trước.
2. Qua **KHỞI ĐỘNG / LAUNCH**, xem thư mục game và dòng Riot Client đã xanh chưa.
3. Thử mở game thẳng từ Riot Client. Cách này cũng lỗi thì lo phần Riot/game trước.
4. Tắt Mods và mấy nút áp dụng khi Play của FPS, Stretch, Giảm đồ hoạ.
5. Thử lại một lần, làm nốt đăng nhập và mã MFA nếu Riot hỏi.

Đừng mở nhiều phiên hay bấm Play liên tục. Nhật ký báo lỗi thì chép đúng dòng đó, che thông tin riêng đi.

## Tự đăng nhập không điền

Kiểm tra đúng acc, đúng thông tin, có quyền admin. Lúc app điền thì để Riot Client ở trên, đừng gõ phím hay chuyển cửa sổ. Vẫn không được thì tắt tự đăng nhập, gõ tay. Đừng gửi mật khẩu cho ai để nhờ "kiểm tra hộ".

## Freesize mở rồi đóng game

Acc mới trên máy có thể cần tạo thiết lập lần đầu. Chờ thông báo và làm theo. Lặp mãi thì dừng lại, gửi lỗi — đừng xoá sạch hồ sơ VALORANT.

## Màn hình không về đúng độ phân giải

Thoát game bình thường, để HiddenDisplay mở cho nó khôi phục. Vẫn nhìn được desktop thì:

1. Mở **Windows Settings → System → Display**.
2. Xem đã chọn đúng màn hình, chế độ Extend, màn hình chính.
3. Chọn lại độ phân giải cũ, vào **Advanced display** kiểm Hz.
4. Vừa đổi trong Windows mà hiện hộp xác nhận mờ mờ thì để bộ đếm chạy hết, đừng bấm giữ.

Bộ đếm của Windows không cứu được mọi thay đổi do app gây ra. Mất hình lâu thì đừng bấm Test/Play mù nữa — phục hồi qua Windows/driver, tốt nhất là có người ngồi cùng máy.

## Máu vẫn cam, hoặc không đổi gì

Xem đã bật đúng mục chưa, file máu tải xong chưa, và có mở game bằng HiddenDisplay không. Muốn về nội dung người lớn thì vào lobby trước, rồi dùng **Sửa máu cam/vàng**, không phải **Bật máu cam/vàng**. [Các bước chi tiết](./mods.md).

Setting không lưu được thì có thể file đang bị khoá chỉ đọc. Thoát game, sao lưu rồi mới xem. Đừng xoá cả thư mục.

## Crash lúc dùng Mods, không biết file về chưa

Thoát game. Giữ nguyên `%LOCALAPPDATA%\HiddenDisplay\.originals_backup` và nhật ký. Đừng xoá bản sao lưu, cũng đừng lấy file game từ nguồn khác chép vào.

Không chắc đã khôi phục xong thì dừng dùng Mods, hỏi hỗ trợ. Có thể phải sửa chữa game bằng Riot Client trước khi chơi tiếp.

## Potato graphic không đổi gì / lỗi súng ngắm

Kiểm tra máy có được hỗ trợ và nút áp dụng khi Play đã bật. Test chạy được không có nghĩa vào game thấy khác. **Super ValoCraft** bị lỗi scope thì bỏ preset đó, thử mức nhẹ hơn ngoài trận. [Hướng dẫn đầy đủ](./reduce-graphics.md).

Crash xong mà app NVIDIA khác báo lỗi quyền file thì thoát game, mở lại HiddenDisplay bằng admin để nó thử phục hồi. Đừng xoá DLL.

## Điện thoại không vào được E-date

Kiểm tra chung Wi-Fi, LAN đã bật, PIN đúng, và đã quét QR mới sau khi đổi PIN. Wi-Fi khách thường chặn hai máy nhìn thấy nhau; xem firewall mạng Private. Đừng mở cổng ra Internet để "sửa".

## Tier List hoặc lineup trống

Tier List cần nhận ra map, lineup cần đúng tướng/map. Xem lại Internet, thử lại sau nếu nguồn chưa có dữ liệu. Lineup thì vẫn dùng file riêng được.

## Lưu tâm rồi mà game chưa đổi

Xem lại đã bấm **Lưu vào game**, có thông báo thành công, và đã khởi động lại VALORANT chưa. Chỉ chỉnh tâm ảo thì tâm thật trong game không đổi. [Hai công cụ khác nhau](./crosshair.md).

## Discord không hiện / tắt cửa sổ mà app vẫn chạy

Xem [Discord & cài đặt](./discord.md) để kiểm Activity của Discord và menu khay hệ thống.

## Cần gửi lỗi?

Đừng gửi cả thư mục app. Chuẩn bị phiên bản, các bước đã làm và một đoạn nhật ký đã che thông tin, rồi hỏi trong [Discord của HiddenDisplay](https://discord.com/invite/qyazsuHkk5). [Mẫu báo lỗi](./about.md).
