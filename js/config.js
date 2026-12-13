/* =========================================================================
 *  CẤU HÌNH THIỆP CƯỚI
 *  Đây là file DUY NHẤT bạn cần sửa để thay nội dung thiệp.
 *  - Các tên, ngày giờ, địa chỉ bên dưới chỉ là DỮ LIỆU MẪU, hãy thay bằng thông tin thật.
 *  - Ảnh: chép ảnh vào thư mục /images đúng tên file như bên dưới
 *    (ảnh nào chưa có, thiệp sẽ tự hiện khung ảnh tạm màu đỏ).
 * ========================================================================= */
window.WEDDING = {
  /* ---------- Cô dâu & chú rể ---------- */
  groom: {
    fullName: "Nguyễn Minh Quân",   // tên đầy đủ
    shortName: "Minh Quân",         // tên gọi ngắn (hiện ở bìa thiệp, giới thiệu)
    role: "Trưởng nam",             // Trưởng nam / Thứ nam / Út nam ...
    photo: "images/chu-re.jpg",
  },
  bride: {
    fullName: "Trần Ngọc Anh",
    shortName: "Ngọc Anh",
    role: "Út nữ",                  // Trưởng nữ / Thứ nữ / Út nữ ...
    photo: "images/co-dau.jpg",
  },

  /* ---------- Gia đình hai bên ---------- */
  families: {
    groom: {
      label: "Nhà trai",
      parents: ["Nguyễn Văn Hùng", "Lê Thị Hoa"], // [Ông, Bà]
      address: "Xã ..., Huyện ..., Tỉnh ...",
    },
    bride: {
      label: "Nhà gái",
      parents: ["Trần Văn Nam", "Phạm Thị Lan"],
      address: "Xã ..., Huyện ..., Tỉnh ...",
    },
  },

  /* ---------- Ngày cưới chính (dùng cho bìa thiệp, lịch & đếm ngược) ----------
   * Định dạng: "YYYY-MM-DDTHH:mm" (giờ Việt Nam) */
  weddingDate: "2027-01-16T10:30",

  /* ---------- Các sự kiện (có thể thêm/bớt) ----------
   * lunar: để trống "" thì thiệp TỰ TÍNH ngày âm lịch. */
  events: [
    {
      title: "Tiệc cưới",
      note: "Đến dự bữa cơm thân mật chung vui cùng gia đình chúng tôi",
      datetime: "2027-01-16T10:30",
      lunar: "",
    },
    {
      title: "Lễ thành hôn",
      note: "",
      datetime: "2027-01-16T12:30",
      lunar: "",
    },
  ],

  /* ---------- Địa điểm (có thể thêm nhiều) ----------
   * mapQuery: địa chỉ hoặc tọa độ "lat,lng" để hiện bản đồ.
   * mapLink : link Google Maps "Chia sẻ" (nếu có) cho nút Chỉ đường. */
  locations: [
    {
      name: "Tư gia nhà trai",
      address: "Xóm ..., Xã ..., Huyện ..., Tỉnh ...",
      mapQuery: "Hồ Gươm, Hà Nội",
      mapLink: "",
    },
  ],

  /* ---------- Liên hệ (hiện ngay dưới phần Địa điểm) ----------
   * Ai để phone: "" thì không hiện. zalo: true để có thêm nút nhắn Zalo. */
  contacts: [
    { label: "Chú rể", name: "Minh Quân", phone: "0344398632", zalo: true },
    { label: "Cô dâu", name: "Ngọc Anh", phone: "011111111", zalo: true },
  ],

  /* ---------- Bìa thiệp (màn hình "Mở thiệp") ----------
   * Gửi link riêng cho từng khách: https://<ten-ban>.github.io/<repo>/?to=Anh%20Tuấn%20%26%20chị%20Mai */
  cover: {
    greeting: "Trân trọng kính mời",
    defaultGuest: "Bạn & người thương",
    subline: "đến dự buổi tiệc chung vui cùng gia đình",
    button: "Mở thiệp",
  },

  /* ---------- Ảnh bìa lớn ---------- */
  hero: {
    photo: "images/anh-bia.jpg",
    script: "Our",
    line1: "Love",
    line2: "Begins",
    tagline: ["From", "now", "on"],
  },

  /* ---------- Thư mời ---------- */
  invitation: [
    "Sau một chặng đường tìm hiểu và yêu thương, chúng con đã quyết định cùng nhau xây dựng tổ ấm, chính thức bước vào hành trình mới của cuộc đời.",
    "Trong niềm hạnh phúc của ngày trọng đại, chúng con trân trọng kính mời Quý khách đến tham dự Lễ Thành Hôn và chung vui cùng gia đình.",
    "Sự hiện diện cùng những lời chúc phúc của Quý khách là niềm vinh hạnh, là món quà quý giá và ý nghĩa nhất dành cho chúng con trong ngày vui.",
  ],

  /* ---------- Các ảnh khác ---------- */
  photos: {
    date: "images/ngay-cuoi.jpg",     // ảnh phía trên lịch
    trueLove: "images/true-love.jpg", // ảnh khung oval "True Love"
    final: "images/cuoi-thiep.jpg",   // ảnh cuối thiệp
  },

  /* ---------- Album ảnh (thêm bớt tùy ý) ---------- */
  gallery: [
    "images/album-1.jpg",
    "images/album-2.jpg",
    "images/album-3.jpg",
    "images/album-4.jpg",
    "images/album-5.jpg",
    "images/album-6.jpg",
  ],

  /* ---------- Mừng cưới online ----------
   * bankBin: mã BIN ngân hàng để tự tạo mã VietQR (vd Vietcombank 970436, Techcombank 970407,
   *          MB 970422, VietinBank 970415, BIDV 970418, ACB 970416, TPBank 970423, VPBank 970432).
   *          Để trống "" nếu không muốn tự tạo QR.
   * qrImage: hoặc dùng ảnh QR có sẵn, vd "images/qr-nha-trai.png" (ưu tiên hơn bankBin). */
  gifts: {
    show: false,   // false = ẩn cả phần "Gửi gắm yêu thương" (số tài khoản). Đổi thành true để hiện lại.
    showQR: false, // false = ẩn khung mã QR, chỉ hiện số tài khoản. Đổi thành true để hiện lại.
    intro: [
      "Xin gửi kèm số tài khoản dành cho quý khách không thể đến dự trực tiếp.",
      "Rất mong quý khách thông cảm và hiểu cho.",
    ],
    accounts: [
      { side: "Nhà trai", owner: "NGUYEN MINH QUAN", bank: "Tên ngân hàng", number: "0000000000", bankBin: "", qrImage: "" },
      { side: "Nhà gái", owner: "TRAN NGOC ANH", bank: "Tên ngân hàng", number: "0000000000", bankBin: "", qrImage: "" },
    ],
  },

  /* ---------- Xác nhận tham dự & Sổ lưu bút ----------
   * endpoint: URL Web App của Google Apps Script (xem README.md, mục "Kết nối Google Sheet").
   * Để trống "" thì thiệp chạy ở CHẾ ĐỘ THỬ: dữ liệu chỉ lưu trên trình duyệt của người gửi. */
  rsvp: {
    endpoint: "https://script.google.com/macros/s/AKfycbyWVmFnSQ_Uosoj9nqlIdzp41pimxqfIYNMqBjSZcFy27t0LhaMVWny5a3eSukPrAc2EA/exec",
    deadline: "", // vd "10/01/2027" – hiện dòng "Vui lòng xác nhận trước ngày ..."
    maxWishes: 10, // số lời chúc mới nhất chạy trên thiệp
  },

  /* ---------- Lời cảm ơn cuối thiệp ---------- */
  thanks: "Sẽ thật tuyệt vời biết bao nếu chúng ta được hội ngộ trong ngày đặc biệt này, tôi hy vọng bạn sẽ là nhân chứng cho tình yêu của chúng tôi trong ngày trọng đại này!",

  /* ---------- Nhạc nền ----------
   * Chép file mp3 vào thư mục /music rồi điền đường dẫn, vd "music/nhac-nen.mp3". Để trống = không có nhạc. */
  music: "music/i-do.mp3",

  /* ---------- Hiệu ứng ---------- */
  effects: {
    petals: true, // cánh hoa rơi nhẹ
  },
};
