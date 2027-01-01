# HiddenDisplay — hướng dẫn sử dụng

Wiki Việt/Anh cho người dùng bản `HiddenDisplay.exe` **3.0.0** (HiddenDisplay 3.0), dùng VitePress 1.6.4 và GitHub Pages. Tên hiển thị trên site là **HiddenDisplay 3.0**; thư mục/repository có thể giữ tên HiddenWiki.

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
- `docs/en/index.md`, `docs/en/guide/`: English cùng slug để đổi ngôn ngữ (10 trang mỗi ngôn ngữ).
- `docs/.vitepress/config.mts`: nav, sidebar 3 nhóm (Bắt đầu · Tính năng · Hỗ trợ & thông tin), locales, tìm kiếm local.
- `docs/.vitepress/theme/`: mở rộng theme mặc định, không thêm UI framework.
- `docs/public/images/controls/`: ảnh chụp các nút trong ứng dụng bằng tiếng Việt và tiếng Anh.
- `.github/workflows/deploy.yml`: build bằng `npm ci`, upload và deploy Pages.

### Các trang hướng dẫn

`getting-started`, `installation`, `stretch`, `potato-graphic`, `agent-picker`, `party`, `settings`, `troubleshooting`, `safety`, `about`. `scripts/check-build.mjs` kiểm tra hai thư mục guide có cùng slug và số trang HTML (`số trang VI × 2 + 3`).

## Quy tắc nội dung

Trang Hướng dẫn sử dụng hướng dẫn chọn **Áp dụng khi PLAY** và mở game bằng **PLAY VALORANT**. Mỗi trang trong nhóm Tính năng chỉ mô tả tác dụng của tính năng và điều kiện phần cứng khi có. Duy trì cùng đường dẫn và nội dung tương ứng ở bản tiếng Việt và tiếng Anh.
