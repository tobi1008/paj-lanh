# Paj Lanh — Giao diện web

Website giới thiệu và bán phụ kiện thời trang từ vải lanh H’Mông, dựng lại từ thiết kế Figma **PAJ LANH**.
Chỉ có phần giao diện (HTML + CSS + JavaScript thuần), không có backend.

## Mở web

Bấm đúp vào `index.html` để mở bằng trình duyệt, hoặc chạy một server tĩnh:

```bash
python3 -m http.server 8765
```

rồi vào http://localhost:8765

## Các trang

| File | Trang trong Figma |
|---|---|
| `index.html` | Trang chủ |
| `cua-hang.html` | Cửa hàng (danh mục + lọc giá) |
| `san-pham.html?id=...` | Chi tiết sản phẩm (mặc định: Bộ sưu tập Hoa Miền Đá) |
| `gio-hang.html` | Giỏ hàng |
| `don-hang.html` | Đơn hàng (Đang chuẩn bị / Đang giao / Đã giao) |

## Tính năng giả lập (chạy trên trình duyệt)

- Thêm vào giỏ, tăng giảm số lượng, xóa sản phẩm. Giỏ hàng lưu trong `localStorage`.
- Nút trái tim lưu sản phẩm yêu thích. Icon trái tim trên header mở danh sách yêu thích.
- Lọc theo danh mục và khoảng giá, ô tìm kiếm trên header.
- Mã giảm giá thử: `PAJLANH10` (giảm 10%).
- Bấm "Thanh toán" sẽ chuyển sang trang Đơn hàng với đơn vừa đặt.
- Giao diện co giãn cho máy tính bảng và điện thoại.

## Cấu trúc

```
assets/css/style.css   toàn bộ style
assets/js/main.js      dữ liệu sản phẩm, header/footer, giỏ hàng
assets/img/            ảnh cắt từ bản thiết kế (2x)
```

Font: Be Vietnam Pro (Google Fonts). Chữ trang trí (Hoa Miền Đá, About Us, Mission) dùng ảnh cắt từ thiết kế.
