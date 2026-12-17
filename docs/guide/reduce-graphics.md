# Potato / Giảm đồ hoạ

**Vào: KHÁC / OTHER → Giảm đồ họa (NVIDIA) / Reduce graphics (NVIDIA).**

Chỗ này để thử hình ảnh kiểu "potato". Khác với **Hạ đồ họa trong config game** ở trang FPS — cái kia chỉ sửa setting trong game, cái này đụng tới cả profile NVIDIA của VALORANT.

## Máy bạn có chạy được không?

- App ghi hỗ trợ **GTX 1x và dòng RTX**. Có card NVIDIA chưa chắc đã nằm trong danh sách.
- Chạy app bằng quyền admin.
- Đã mở VALORANT bình thường ít nhất một lần trên máy.

Báo không tìm thấy thiết lập NVIDIA của game thì mở game từ Riot Client một lần, thoát, rồi thử lại.

## Thử một preset

1. Đóng VALORANT.
2. Chọn preset: **Low, Medium, High, ValoCraft :)** hoặc **Super ValoCraft**.
3. Mới thử thì cứ **Low** trước, đừng nhảy thẳng lên mức cực đoan.
4. Bấm **Kiểm tra / Test** để xem app ghi được thiết lập NVIDIA không.
5. Bật **Áp dụng khi bấm CHƠI VALORANT**.
6. Bấm **CHƠI VALORANT**, vào range xem hình trước khi tìm trận.

**Kiểm tra / Test không mở game để cho bạn xem kết quả.** Nó cũng không phải thao tác chỉ đọc — thiết lập driver có thể đã được lưu rồi. Muốn biết hiệu ứng thế nào thì phải vào game nhìn.

::: warning Super ValoCraft và súng ngắm
App có cảnh báo lỗi với Marshal, Operator và vài khẩu khác: lúc bật scope màn hình có thể bị phủ một màu. Gặp thì bỏ preset đó, thử mức nhẹ hơn ngoài trận.
:::

## Biết trước khi bật

Trong lúc game mở, tính năng có thể tạm chặn quyền đọc một file driver NVIDIA (`nvapi64.dll`). App khác chạy cùng tài khoản Windows có thể bị ảnh hưởng theo. Xong việc app sẽ thử mở lại quyền, nhưng crash giữa chừng thì có thể còn sót lỗi.

Không chấp nhận được chuyện này thì đừng bật. Cũng đừng mong FPS tăng cố định hay hình ảnh ổn định qua mọi bản cập nhật game.

## Quay về bình thường

1. Thoát game.
2. Tắt nút áp dụng khi Play để lần sau không bị áp lại.
3. Muốn trả profile NVIDIA về mặc định thì vào **NVIDIA Control Panel → Manage 3D settings → Program Settings**, tìm VALORANT.

Reset profile cũng xoá luôn mấy tuỳ chỉnh bạn từng tự đặt. Tắt nút trong app không tự lấy lại toàn bộ giá trị cũ.

**App crash một lần:** app NVIDIA khác báo lỗi thì mở lại HiddenDisplay bằng admin, đọc nhật ký khôi phục. Chưa hết thì [gửi lỗi](./about.md). Đừng xoá DLL hay tự sửa quyền file hệ thống theo mấy bài viết không rõ nguồn.
