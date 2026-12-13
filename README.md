# Thiệp cưới online (Đỏ son & Kem)

Trang thiệp cưới tĩnh (HTML/CSS/JS thuần, không cần cài đặt hay build), chạy được trên **GitHub Pages**.

Các phần của thiệp: bìa "Mở thiệp" có tên khách mời riêng, ảnh bìa "Our Love Begins", thư mời, thông tin hai họ,
giới thiệu cô dâu chú rể, lịch các sự kiện (tự tính ngày âm lịch), lịch tháng và đồng hồ đếm ngược, nút "Lưu vào lịch",
khung ảnh oval "True Love", bản đồ chỉ đường, mừng cưới (QR + sao chép số tài khoản), album ảnh,
xác nhận tham dự, sổ lưu bút, nhạc nền và cánh hoa rơi.

```
thiep-cuoi/
├── index.html          ← tiêu đề trang & ảnh khi chia sẻ link (sửa phần <head>)
├── tao-link.html       ← trang tạo link mời riêng cho từng khách (chỉ bạn dùng)
├── js/config.js        ← ★ TOÀN BỘ NỘI DUNG THIỆP: tên, ngày giờ, địa điểm, tài khoản...
├── images/             ← chép ảnh cưới vào đây
├── music/              ← (tuỳ chọn) nhạc nền .mp3
├── apps-script/Code.gs ← code Google Sheet cho xác nhận tham dự & sổ lưu bút
├── css/style.css       ← giao diện (màu sắc ở đầu file)
└── js/main.js, lunar.js
```

---

## 1. Sửa nội dung

Mở **`js/config.js`** và thay dữ liệu mẫu (tên, ngày giờ, địa chỉ, ngân hàng...). Mỗi mục đều có chú thích.

- **Ngày giờ** ghi theo dạng `"2027-01-16T10:30"` (giờ Việt Nam).
- **Ngày âm lịch** để `lunar: ""` thì thiệp tự tính, ví dụ *"Tức ngày 9 tháng 12 năm Bính Ngọ"*.
- **Bản đồ**: điền `mapQuery` bằng địa chỉ hoặc toạ độ `"21.0285,105.8542"`. Nếu có link "Chia sẻ" từ Google Maps thì dán vào `mapLink`.
- **Liên hệ**: điền số điện thoại vào `contacts`. Thiệp hiện nút **Gọi** và **Zalo** ngay dưới phần Địa điểm. Ai để `phone: ""` thì không hiện.
- **QR mừng cưới**: điền `bankBin`, tức mã BIN của ngân hàng (đã liệt kê trong file), để thiệp tự tạo mã VietQR.
  Bạn cũng có thể chụp mã QR trong app ngân hàng, lưu vào `images/` rồi điền `qrImage: "images/qr-nha-trai.png"`.

Sau đó mở **`index.html`** và sửa `<title>` cùng các dòng `og:*` ở đầu file. Đây là tiêu đề và ảnh hiện ra khi gửi link qua Zalo/Messenger.
Lưu ý `og:image` phải là link đầy đủ, ví dụ `https://ten-ban.github.io/thiep-cuoi/images/anh-bia.jpg`.

## 2. Thêm ảnh

Chép ảnh vào thư mục `images/` **đúng tên file** dưới đây. Ảnh nào chưa có, thiệp tự hiện khung đỏ tạm.

| Tên file | Vị trí | Gợi ý tỉ lệ |
|---|---|---|
| `anh-bia.jpg` | Ảnh bìa lớn "Our Love Begins" | dọc 2:3 (vd 1200×1800) |
| `chu-re.jpg`, `co-dau.jpg` | Giới thiệu hai bên | dọc 3:4 |
| `ngay-cuoi.jpg` | Ảnh trên lịch | dọc 4:5 |
| `true-love.jpg` | Khung oval nghiêng | dọc, nhân vật ở giữa |
| `album-1.jpg` … `album-6.jpg` | Album (thêm/bớt trong `gallery`) | dọc 4:5 |
| `cuoi-thiep.jpg` | Ảnh cuối thiệp | gần vuông |

> Nên nén ảnh trước khi đưa lên (rộng khoảng 1200px, dưới 400KB mỗi ảnh) để thiệp mở nhanh trên điện thoại. Có thể dùng https://squoosh.app.
> Ảnh bìa nên để khoảng trống ở nửa dưới để chữ trắng "Our Love Begins" dễ đọc.

Ảnh dùng tên file khác cũng được, chỉ cần sửa đường dẫn tương ứng trong `config.js`.

## 3. Nhạc nền (tuỳ chọn)

Chép file vào `music/`, ví dụ `music/nhac-nen.mp3`, rồi sửa `music: "music/nhac-nen.mp3"` trong `config.js`.
Nhạc bắt đầu phát khi khách bấm "Mở thiệp". Nút tròn ở góc phải dưới dùng để bật/tắt nhạc.

## 4. Gửi link riêng cho từng khách

Mở trang **`tao-link.html`**, ví dụ `https://ten-ban.github.io/thiep-cuoi/tao-link.html` hoặc http://localhost:8000/tao-link.html khi xem trên máy:

1. Dán danh sách tên khách, mỗi dòng một người. Có thể copy cả cột tên từ Excel.
2. Sửa lời mời gửi kèm nếu muốn (`{ten}`, `{link}`, `{cap_doi}` sẽ được tự thay).
3. Bấm **Sao chép lời mời** ở từng khách để dán vào Zalo/Messenger. Hoặc **Sao chép tất cả**, hoặc **Tải file Excel** để lưu danh sách.

Khi mở link, bìa thiệp hiện tên khách thay cho "Bạn & người thương". Tên có ký tự `&`, dấu tiếng Việt... đều được tự xử lý.
Danh sách khách chỉ lưu trên trình duyệt của bạn. Thiệp không có nút dẫn tới trang này nên khách không thấy.

Muốn tự gõ tay thì thêm `?to=` vào cuối link: `https://ten-ban.github.io/thiep-cuoi/?to=Cô Hoa`

## 5. Kết nối Google Sheet (xác nhận tham dự & sổ lưu bút)

Khi chưa kết nối, thiệp chạy ở **chế độ thử**: lời chúc chỉ lưu trên trình duyệt của người gửi và có dòng nhắc màu vàng.
Để nhận dữ liệu thật (miễn phí):

1. Vào https://sheets.new để tạo Google Sheet mới, đặt tên tuỳ ý (vd "Thiệp cưới").
2. Chọn menu **Tiện ích mở rộng → Apps Script**.
3. Xoá code có sẵn, dán toàn bộ nội dung file `apps-script/Code.gs`, rồi bấm 💾 Lưu.
4. Bấm **Triển khai → Tuỳ chọn triển khai mới**, chọn bánh răng ⚙ → **Ứng dụng web**:
   - *Thực thi với tư cách*: **Tôi**
   - *Người có quyền truy cập*: **Bất kỳ ai**
   - Bấm **Triển khai** và cấp quyền cho tài khoản Google của bạn. Nếu hiện cảnh báo "Google chưa xác minh", chọn *Nâng cao → Đi tới ... (không an toàn)*. Đây là script của chính bạn.
5. Copy **URL ứng dụng web** (dạng `https://script.google.com/macros/s/AKfy.../exec`) và dán vào `config.js`:
   ```js
   rsvp: { endpoint: "https://script.google.com/macros/s/AKfy.../exec", deadline: "10/01/2027" },
   ```

Dữ liệu được ghi vào 2 trang tính **XacNhan** (danh sách khách xác nhận) và **LoiChuc** (sổ lưu bút).
Muốn ẩn một lời chúc khỏi thiệp, đổi ô cột **Hiển thị** của dòng đó thành `FALSE`.

> Nếu sau này sửa `Code.gs`, cần vào *Triển khai → Quản lý các bản triển khai → ✏️ → Phiên bản: Phiên bản mới* thì thay đổi mới có hiệu lực.

## 6. Xem thử trên máy

Mở Terminal trong thư mục này rồi chạy:

```bash
python3 -m http.server 8000
```

Sau đó mở http://localhost:8000 trong trình duyệt. Mở thẳng file `index.html` cũng xem được, nhưng bản đồ và một số tính năng có thể không chạy.

## 7. Đưa lên GitHub Pages

**Cách A: dùng web GitHub, không cần lệnh**

1. Đăng nhập https://github.com, bấm **New repository**, đặt tên ví dụ `thiep-cuoi`, chọn **Public** rồi bấm Create.
2. Trong repo mới, bấm **uploading an existing file**, kéo thả *toàn bộ nội dung* thư mục này vào (index.html, css, js, images, music...), rồi bấm **Commit changes**.
3. Vào **Settings → Pages**, ở mục *Branch* chọn `main` / `(root)` rồi bấm **Save**.
4. Đợi 1–2 phút, thiệp sẽ có ở `https://<ten-github>.github.io/thiep-cuoi/`.

**Cách B: dùng git**

```bash
cd "thiep-cuoi"
git init -b main
git add .
git commit -m "Thiệp cưới"
git remote add origin https://github.com/<ten-github>/thiep-cuoi.git
git push -u origin main
```
Sau đó bật Pages như bước 3 ở trên.

> Muốn link ngắn gọn `https://<ten-github>.github.io` (không có `/thiep-cuoi`), đặt tên repo đúng là `<ten-github>.github.io`.

Mỗi lần sửa `config.js` hoặc thêm ảnh, chỉ cần upload/push lại, GitHub Pages tự cập nhật sau khoảng 1 phút.

## Đổi màu

Các màu chính nằm ở đầu file `css/style.css` (`--red`, `--wine`, `--gold`, `--cream`...).
