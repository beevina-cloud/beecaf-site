# beevina.net

Trang web bán hàng của BEEVINA: phần mềm BeeCAF, trang chờ ứng dụng mới, và cửa hàng đồ công nghệ (affiliate, dropshipping). Web tĩnh, chạy trên GitHub Pages, không cần build.

## Các trang
| Trang | Nội dung |
| --- | --- |
| `index.html` | Trang chủ BEEVINA |
| `beecaf.html` | Giới thiệu BeeCAF, bảng giá, hỏi đáp |
| `sap-ra-mat.html` | Trang chờ (waitlist) cho ứng dụng mới, Phòng R&D dùng để kiểm chứng ý tưởng |
| `cua-hang.html` | Cửa hàng công nghệ, lọc theo danh mục, tìm kiếm |
| `lien-he.html` | Form liên hệ, đặt hàng |
| `privacy.html`, `dieu-khoan.html`, `hoan-tien.html` | Chính sách |

## Sửa thông tin (không cần biết lập trình)
1. `assets/js/config.js`: số Zalo, Facebook, link Chrome Web Store, link thanh toán Dodo, nơi nhận form, bật/tắt dropshipping.
2. `data/san-pham.json`: danh sách sản phẩm. Mỗi sản phẩm có `loai` là `phan-mem`, `affiliate` hoặc `dropship`; `noibat: true` để hiện ở trang chủ; `hien: false` để ẩn.
3. `data/y-tuong.json`: các ý tưởng ứng dụng trên trang Sắp ra mắt.

Các mục có `ghichu` bắt đầu bằng "MẪU" là dữ liệu mẫu, cần thay bằng link và sản phẩm thật trước khi mở bán.

## Xem thử trên máy
```
python3 -m http.server 8000
```
rồi mở http://localhost:8000
