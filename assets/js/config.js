/* ===== CẤU HÌNH BEEVINA.NET =====
   Anh chỉ cần sửa các dòng trong ngoặc kép bên dưới.
   Để trống "" thì nút tương ứng sẽ tự hiện "Sắp mở bán" hoặc chuyển sang trang Liên hệ. */
window.BEEVINA = {
  email: "beevina@gmail.com",
  zalo: "",        // số Zalo bán hàng, ví dụ "0901234567"
  facebook: "",    // link trang Facebook, ví dụ "https://facebook.com/beevina"
  chromeStore: "", // link BeeCAF trên Chrome Web Store khi đã được duyệt
  edgeStore: "",   // link BeeCAF trên Edge Add-ons khi đã được duyệt
  // Bật bán hàng giao tận nhà (dropshipping). Kế hoạch: để false đến sau tháng 6/2027.
  dropship: false,
  // Nơi nhận form đăng ký (Formspree, Google Apps Script...). Để trống thì form mở ứng dụng email.
  formEndpoint: "",
  // Link thanh toán Dodo Payments (tạo trong trang quản lý Dodo > Products > Checkout link)
  checkout: {
    "pro-thang": "",
    "pro-nam": "",
    "tron-doi": ""
  }
};
