/**
 * Google Apps Script – nhận "Xác nhận tham dự" & "Sổ lưu bút" từ thiệp cưới.
 *
 * Cách cài (chi tiết trong README.md):
 *  1. Tạo 1 Google Sheet mới → menu Tiện ích mở rộng (Extensions) → Apps Script.
 *  2. Xóa code mặc định, dán toàn bộ file này vào, bấm Lưu.
 *  3. Triển khai (Deploy) → Tùy chọn triển khai mới (New deployment) → loại "Ứng dụng web" (Web app)
 *       - Thực thi với tư cách (Execute as): Tôi (Me)
 *       - Người có quyền truy cập (Who has access): Bất kỳ ai (Anyone)
 *  4. Copy URL Web app (dạng https://script.google.com/macros/s/.../exec)
 *     dán vào rsvp.endpoint trong js/config.js.
 *
 * Dữ liệu được ghi vào 2 trang tính: "XacNhan" và "LoiChuc".
 * Muốn ẩn 1 lời chúc khỏi thiệp: đổi cột "Hiển thị" của dòng đó thành FALSE.
 */

const SHEET_RSVP = "XacNhan";
const SHEET_WISHES = "LoiChuc";
const MAX_LEN = 500;

function doPost(e) {
  const p = (e && e.parameter) || {};
  const name = clean(p.name, 60);
  if (!name) return json({ ok: false, error: "missing name" });

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const message = clean(p.message, MAX_LEN);

    if (p.type === "rsvp") {
      sheet(ss, SHEET_RSVP, ["Thời gian", "Họ tên", "Điện thoại", "Khách của", "Tham dự", "Số người", "Lời nhắn"])
        .appendRow([new Date(), name, clean(p.phone, 20), clean(p.side, 20), clean(p.attend, 10), clean(p.guests, 5), message]);
    }
    if (message) {
      sheet(ss, SHEET_WISHES, ["Thời gian", "Họ tên", "Lời chúc", "Hiển thị"])
        .appendRow([new Date(), name, message, true]);
    }
  } finally {
    lock.releaseLock();
  }
  return json({ ok: true });
}

function doGet(e) {
  const action = e && e.parameter && e.parameter.action;
  if (action !== "wishes") return json({ ok: true });

  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_WISHES);
  if (!sh || sh.getLastRow() < 2) return json({ wishes: [] });

  const rows = sh.getRange(2, 1, sh.getLastRow() - 1, 4).getValues();
  const wishes = rows
    .filter((r) => r[1] && r[2] && r[3] !== false && String(r[3]).toUpperCase() !== "FALSE")
    .slice(-200)
    .reverse()
    .map((r) => ({ name: String(r[1]).replace(/^'/, ""), message: String(r[2]).replace(/^'/, "") }));
  return json({ wishes });
}

/* ---------------- helpers ---------------- */
function sheet(ss, name, headers) {
  let sh = ss.getSheetByName(name);
  if (!sh) {
    sh = ss.insertSheet(name);
    sh.appendRow(headers);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, headers.length).setFontWeight("bold");
  }
  return sh;
}

// Cắt độ dài & chặn chèn công thức (=, +, -, @) vào Google Sheet
function clean(v, max) {
  let s = String(v == null ? "" : v).trim().slice(0, max);
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
