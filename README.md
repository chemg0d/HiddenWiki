# HiddenDisplay — hướng dẫn sử dụng

Wiki Việt/Anh cho người dùng bản `HiddenDisplay.exe` 2.6.1, dùng VitePress 1.6.4 và GitHub Pages. Tên hiển thị trên site là **HiddenDisplay**; thư mục/repository có thể giữ tên HiddenWiki.

Vite được override lên 6.4.6 để tránh các advisory trên Vite 5 đi kèm VitePress 1.6.4; cần kiểm tra lại build/dev khi nâng dependency. Không mở dev/preview server ra mạng công cộng.

## Chạy tại máy

Yêu cầu Node.js 22 trở lên; khuyên dùng Node.js 24 LTS.

```powershell
npm ci
npm run docs:dev
```

Mở địa chỉ VitePress in ra trong terminal.

Dừng dev/preview bằng `Ctrl+C` trước khi chạy lại `npm ci`; Windows có thể khoá file Rollup khi server còn chạy.

```powershell
npm run docs:build
npm run docs:check
npm run docs:preview
```

## Đưa lên GitHub Pages

1. Tạo repository đích trên GitHub, ví dụ `HiddenWiki`. Không cần đưa mã nguồn app vào repo wiki.
2. Đưa các file trong thư mục này lên nhánh `main`, bao gồm `package-lock.json` và `.github/workflows/deploy.yml`. Không đưa `node_modules` hoặc `docs/.vitepress/dist` lên.
3. Trong repository, vào **Settings → Pages → Build and deployment → Source → GitHub Actions**.
4. Push vào `main`, hoặc chạy workflow **Deploy wiki to GitHub Pages** trong tab Actions.
5. Chờ cả build và deploy hoàn tất. URL thật nằm trong kết quả deployment.

Workflow lấy `base_path` từ GitHub Pages và truyền vào VitePress, nên không phải hardcode tên repo. Với repo `HiddenWiki` của `chemg0d`, URL dự kiến là `https://chemg0d.github.io/HiddenWiki/` (chỉ hoạt động sau khi cấu hình và deploy thành công).

Build thử với subpath tại máy:

```powershell
$env:BASE_PATH="/HiddenWiki"
npm run docs:build
npm run docs:check
npm run docs:preview
```

Mở `/HiddenWiki/` trên địa chỉ preview. Sau đó xoá biến nếu muốn build lại cho domain gốc:

```powershell
Remove-Item Env:BASE_PATH
```

Với custom domain, cấu hình domain trong GitHub Pages trước khi deploy lại; Pages cung cấp base tương ứng. Không bật `cleanUrls` nếu chưa có hosting hỗ trợ URL không đuôi `.html`.

## Cấu trúc

- `docs/index.md`, `docs/guide/`: tiếng Việt mặc định.
- `docs/en/index.md`, `docs/en/guide/`: English cùng slug để đổi ngôn ngữ.
- `docs/.vitepress/config.mts`: nav, sidebar, locales, tìm kiếm local.
- `docs/.vitepress/theme/`: mở rộng theme mặc định, không thêm UI framework.
- `.github/workflows/deploy.yml`: build bằng `npm ci`, upload và deploy Pages.

## Quy tắc nội dung

- Viết cho người dùng file `.exe`: vào đâu, bấm gì, chờ kết quả gì và làm sao dừng/khôi phục. Không yêu cầu đọc mã nguồn, tự build hay hiểu thuật ngữ backend.
- Dùng tên nút Việt/Anh để khớp ngôn ngữ đang chọn trong app.
- Phần gửi lỗi dẫn về [Discord HiddenDisplay](https://discord.com/invite/qyazsuHkk5); GitHub Issues chỉ là lựa chọn phụ.
- Cập nhật cả hai ngôn ngữ và version tài liệu khi hành vi thay đổi.
- Không cam kết “không ban”, hiệu năng hoặc tương thích chưa kiểm thử.
- Không công bố mật khẩu, PIN/QR, token, PUUID hoặc log thô.
- Không mô tả code staged như tính năng đã hoạt động.
- VitePress kiểm tra link nội bộ khi build; không dùng `ignoreDeadLinks` để che lỗi.
- Tìm kiếm chạy tại trình duyệt, không cần API key hay server riêng.

## Trạng thái

Các file và workflow sẵn sàng để build. Chưa tự tạo repo, commit, push hay bật GitHub Pages. Chưa áp đặt giấy phép cho nội dung wiki; chủ dự án nên chọn giấy phép trước khi nhận đóng góp/tái phân phối.

Đã kiểm tra local: cài sạch bằng `npm ci`, build/check ở `/` và `/HiddenWiki/`, tìm kiếm tiếng Việt, đổi ngôn ngữ, menu mobile và reduced motion bằng trình duyệt Edge headless. Ảnh xem trước: `preview-desktop.png`, `preview-mobile.png`. `npm audit` không báo lỗ hổng tại thời điểm kiểm tra; không thay thế kiểm tra định kỳ. Workflow chưa chạy trên GitHub. Sau khi thêm trang Dò thư mục game và viết lại tiếng Việt, build/check đạt 31 trang ở cả `/` và `/HiddenWiki/`; Edge headless xác nhận trang mới nằm đầu mục "Bắt đầu" trong sidebar và điều hướng trang chủ → Dò thư mục game → Mods hoạt động.

Khi sửa nội dung theo bản phát hành, ưu tiên đối chiếu UI của `dist/HiddenDisplay/HiddenDisplay.exe`. Đã đọc và chụp được trang khởi động bản 2.6.1 Tiếng Việt, có che nhật ký trước khi đưa vào `docs/public/images/launch-vi.png`. Thao tác điều khiển bị Windows UIPI chặn vì app chạy admin còn CUA không có quyền tương ứng. Không coi ảnh trang khởi động là đã kiểm chứng toàn bộ UI hoặc một lần chạy game. Các tên nút khác được đối chiếu bảng ngôn ngữ/UI trong mã nguồn.
