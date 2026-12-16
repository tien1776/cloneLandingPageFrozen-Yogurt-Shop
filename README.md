# yokō — Landing page quán frozen yogurt

Landing page cho thương hiệu frozen yogurt hư cấu **yokō** (Canggu, Bali), lấy cảm hứng từ
[shot Dribbble của Kris Anfalova](https://dribbble.com/shots/27974512-Website-Design-Frozen-Yogurt-Shop).
Trang có phần đặt hàng tương tác: chọn vị kem, chọn topping và xem ly kem thay đổi trực tiếp.

## Tính năng

- Landing page đầy đủ: hero đặt hàng, băng chữ chạy, menu vị kem, khu vực cửa hàng, footer.
- Trình dựng ly kem tương tác: tối đa 3 vị, 4 topping, tăng/giảm số lượng, xoá món.
- Cảnh ly kem động: swirl đổi màu và topping thay đổi theo lựa chọn.
- Animation rót kem khi thêm vị mới.
- Tôn trọng `prefers-reduced-motion`: tắt animation và dòng kem khi người dùng yêu cầu.
- Responsive desktop/mobile.

## Công nghệ

- React 19 + Vite 8
- CSS thuần (không framework UI)
- Font: Instrument Sans và Instrument Serif

## Chạy dự án

```bash
npm install
npm run dev      # dev server tại http://localhost:5173
npm run build    # build production vào dist/
npm run preview  # xem bản build
```

## Cấu trúc

```
index.html
src/
  main.jsx        # entry
  App.jsx         # toàn bộ UI: scene ly kem, danh sách chọn, checkout
  data.js         # dữ liệu vị kem và topping (id, tên, màu, ghi chú)
  styles.css      # toàn bộ style, animation, responsive, reduced-motion
public/
  favicon.svg
  images/         # nền ly kem, swirl/topping đã bake, mask seam
vite.config.js
```

## Ghi chú về hình ảnh

Các sprite trong `public/images/` được bake từ khung hình tham chiếu (không phải ảnh stock):

- `scene-empty.webp` — ly kem rỗng (nền của cảnh).
- `swirl-<vị>-full.webp` / `swirl-<vị>-solo.webp` — silhouette swirl đầy đủ (2 swirl) và swirl đơn theo từng vị.
- `seam.webp` — mask mềm để phủ màu vị thứ hai lên trên mà vẫn giữ đường nối tự nhiên.
- `topping-<loại>.webp` — lớp topping đã tách sẵn.

Trong `src/App.jsx`, hằng `IMG_V` thêm query `?v=` vào URL ảnh. **Tăng `IMG_V` mỗi khi bake lại ảnh**
cùng tên để tránh trình duyệt dùng cache cũ.

## Thiết kế

Đây là bài tập clone giao diện dựa trên shot Dribbble nói trên. Thương hiệu yokō là hư cấu.
