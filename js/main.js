/* =========================================================================
 *  Thiệp cưới – dựng nội dung từ window.WEDDING (js/config.js)
 *  Thường bạn KHÔNG cần sửa file này.
 * ========================================================================= */
(function () {
  "use strict";

  const C = window.WEDDING;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const pad = (n) => String(n).padStart(2, "0");

  /* ---------------------------------------------------------------- */
  /* Ngày giờ (luôn hiểu theo giờ Việt Nam, UTC+7)                     */
  /* ---------------------------------------------------------------- */
  const WEEKDAYS = ["Chủ nhật", "Thứ hai", "Thứ ba", "Thứ tư", "Thứ năm", "Thứ sáu", "Thứ bảy"];
  const WEEKDAYS_SHORT = ["CN", "T2", "T3", "T4", "T5", "T6", "T7"];

  function parseDT(str) {
    const m = String(str).match(/(\d{4})-(\d{1,2})-(\d{1,2})(?:[T ](\d{1,2}):(\d{2}))?/);
    if (!m) throw new Error("Ngày giờ không hợp lệ: " + str);
    const [y, mo, d, h, mi] = [+m[1], +m[2], +m[3], +(m[4] || 0), +(m[5] || 0)];
    return {
      y, mo, d, h, mi,
      weekday: new Date(Date.UTC(y, mo - 1, d)).getUTCDay(),
      ts: Date.UTC(y, mo - 1, d, h - 7, mi), // mốc thời gian thật (giờ VN)
    };
  }
  const time12 = (t) => `${((t.h + 11) % 12) + 1}:${pad(t.mi)} ${t.h < 12 ? "AM" : "PM"}`;
  const lunarOf = (t) => {
    if (!window.Lunar) return "";
    const l = Lunar.solarToLunar(t.d, t.mo, t.y);
    return `Tức ngày ${l.day} tháng ${l.month}${l.leap ? " nhuận" : ""} năm ${Lunar.canChiYear(l.year)}`;
  };

  const W = parseDT(C.weddingDate);
  const coupleShort = `${C.groom.shortName} & ${C.bride.shortName}`;

  /* ---------------------------------------------------------------- */
  /* Icon & trang trí                                                  */
  /* ---------------------------------------------------------------- */
  const ICON = {
    heart: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7.5-4.6-10-9.3C.4 8.5 2.3 4.5 6.2 4.5c2.3 0 3.8 1.3 4.8 2.8 1-1.5 2.5-2.8 4.8-2.8 3.9 0 5.8 4 4.2 7.2C19.5 16.4 12 21 12 21z"/></svg>',
    chevron: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>',
    prev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>',
    next: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 21s7-6.1 7-11.5A7 7 0 0 0 5 9.5C5 14.9 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
    cal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><path d="M8 12.5l2.7 2.7L16 9.8"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.6 10.8a15.2 15.2 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"/></svg>',
    pen: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16v4z"/><path d="M13.5 6.5l4 4"/></svg>',
  };

  // Nhành lá dọc (trang trí hai bên)
  const LEAF = `<svg class="leaf LEAFPOS" viewBox="0 0 100 260" fill="currentColor" aria-hidden="true">
    <path d="M52 258C47 190 60 110 38 6" fill="none" stroke="currentColor" stroke-width="2.2"/>
    <path d="M50 228c-24-4-38-20-42-38 22 3 38 17 42 38z"/><path d="M52 196c22-8 32-26 32-44-20 7-31 23-32 44z"/>
    <path d="M51 160c-24-6-36-24-38-42 21 5 36 21 38 42z"/><path d="M50 124c20-10 28-28 26-46-18 9-27 26-26 46z"/>
    <path d="M46 88c-22-8-31-26-31-44 20 7 31 24 31 44z"/><path d="M43 52c17-11 22-28 18-44-15 10-21 26-18 44z"/></svg>`;
  const leaves = () => LEAF.replace("LEAFPOS", "leaf--l") + LEAF.replace("LEAFPOS", "leaf--r");

  // Dây lá ngang (bìa thiệp)
  const SPRIG = (pos) => `<svg class="cover__sprig cover__sprig--${pos}" viewBox="0 0 300 70" fill="currentColor" aria-hidden="true">
    <path d="M8 60C70 22 230 22 292 60" fill="none" stroke="currentColor" stroke-width="1.4"/>
    <path d="M150 30c-6-12-4-24 0-30 4 6 6 18 0 30z"/>
    <path d="M118 33c-12-4-18-14-18-22 10 3 17 11 18 22z"/><path d="M182 33c12-4 18-14 18-22-10 3-17 11-18 22z"/>
    <path d="M86 40c-13-1-21-9-23-17 11 1 20 7 23 17z"/><path d="M214 40c13-1 21-9 23-17-11 1-20 7-23 17z"/>
    <path d="M56 50c-12 1-21-5-25-12 11-1 20 3 25 12z"/><path d="M244 50c12 1 21-5 25-12-11-1-20 3-25 12z"/>
    <circle cx="134" cy="27" r="2.4"/><circle cx="166" cy="27" r="2.4"/><circle cx="100" cy="34" r="2"/><circle cx="200" cy="34" r="2"/></svg>`;

  /** Khung ảnh: nếu file ảnh chưa có, tự hiện ảnh tạm. */
  const photo = (src, label = "Ảnh cưới", cls = "") =>
    `<div class="photo is-empty ${cls}" data-label="${esc(label)}">${src ? `<img src="${esc(src)}" alt="${esc(label)}" loading="lazy" decoding="async" />` : ""}</div>`;

  function wirePhotos(root = document) {
    $$(".photo img", root).forEach((img) => {
      const box = img.closest(".photo");
      const ok = () => box.classList.remove("is-empty");
      const fail = () => img.remove();
      if (img.complete) (img.naturalWidth ? ok : fail)();
      else {
        img.addEventListener("load", ok, { once: true });
        img.addEventListener("error", fail, { once: true });
      }
    });
  }

  const section = (id, kicker, title, body, opts = {}) => `
    <section class="section" id="${id}">
      ${opts.leaves ? leaves() : ""}
      <div class="reveal">
        ${kicker ? `<p class="kicker">${esc(kicker)}</p>` : ""}
        ${title ? `<h2 class="title">${esc(title)}</h2>` : ""}
      </div>
      ${body}
    </section>`;

  /* ---------------------------------------------------------------- */
  /* 1. Bìa thiệp                                                     */
  /* ---------------------------------------------------------------- */
  function renderCover() {
    const params = new URLSearchParams(location.search);
    const guest = (params.get("to") || "").trim() || C.cover.defaultGuest;
    const floats = Array.from({ length: 16 }, () => {
      const size = 14 + Math.random() * 18;
      return `<span style="left:${(Math.random() * 100).toFixed(1)}%;font-size:${size.toFixed(0)}px;animation-duration:${(9 + Math.random() * 9).toFixed(1)}s;animation-delay:${(-Math.random() * 14).toFixed(1)}s">囍</span>`;
    }).join("");

    $("#cover").innerHTML = `
      <div class="cover__float" aria-hidden="true">${floats}</div>
      <div class="cover__card">
        ${SPRIG("top")}${SPRIG("bottom")}
        <div class="cover__medal">${ICON.heart}</div>
        <h1 class="cover__names">${esc(C.groom.shortName)}<em>&amp;</em>${esc(C.bride.shortName)}</h1>
        <div class="divider">❦</div>
        <p class="cover__date">${WEEKDAYS[W.weekday]}, ${W.d} tháng ${W.mo}, ${W.y} · ${time12(W)}</p>
        <p class="cover__greet">${esc(C.cover.greeting)}</p>
        <p class="cover__guest">${esc(guest)}</p>
        <p class="cover__sub">${esc(C.cover.subline)}</p>
        <button class="btn-gold" type="button" id="open-btn">${esc(C.cover.button)}</button>
      </div>`;
    document.title = `Thiệp cưới ${coupleShort}`;
  }

  /* ---------------------------------------------------------------- */
  /* 2. Nội dung thiệp                                                */
  /* ---------------------------------------------------------------- */
  function renderHero() {
    const h = C.hero;
    return `
      <header class="hero">
        ${photo(h.photo, "Ảnh bìa")}
        <div class="hero__text">
          <div class="hero__line"><span class="hero__script">${esc(h.script)}</span><span class="hero__big">${esc(h.line1)}</span></div>
          <div class="hero__line"><span class="hero__big">${esc(h.line2)}</span></div>
          <div class="hero__tag">${h.tagline.map((t) => `<span>${esc(t)}</span>`).join("")}</div>
        </div>
      </header>`;
  }

  function renderInvitation() {
    return section("thu-moi", "Invitation", "Thư Mời",
      `<div class="prose reveal">${C.invitation.map((p) => `<p>${esc(p)}</p>`).join("")}</div>`,
      { leaves: true });
  }

  function renderFamilies() {
    const fam = (f) => `
      <div class="family">
        <p class="family__label">${esc(f.label)}</p>
        <p class="family__ob">Ông Bà</p>
        ${f.parents.map((n) => `<p class="family__name">${esc(n)}</p>`).join("")}
        <p class="family__addr">${esc(f.address)}</p>
      </div>`;
    return section("thong-tin", "Wedding info", "Thông Tin Lễ Cưới", `
      <div class="families reveal">${fam(C.families.groom)}<div class="families__sep"></div>${fam(C.families.bride)}</div>
      <div class="reveal">
        <p class="announce">Trân trọng báo tin<br />Lễ thành hôn của con chúng tôi</p>
        <h3 class="couple-name">${esc(C.groom.fullName)}</h3>
        <p class="couple-role">${esc(C.groom.role)}</p>
        <span class="amp">&amp;</span>
        <h3 class="couple-name">${esc(C.bride.fullName)}</h3>
        <p class="couple-role">${esc(C.bride.role)}</p>
      </div>`);
  }

  function renderProfiles() {
    const p = (who, role) => `
      <div class="profile reveal">
        ${photo(who.photo, role)}
        <p class="profile__role">${role}</p>
        <p class="profile__name">${esc(who.shortName)}</p>
      </div>`;
    return section("gioi-thieu", "Profile", "Giới Thiệu Hai Bên",
      `<div class="profiles">${p(C.groom, "Chú rể")}${p(C.bride, "Cô dâu")}</div>`);
  }

  function renderEvents() {
    const items = C.events.map((e) => {
      const t = parseDT(e.datetime);
      return `
        <div class="event reveal">
          <p class="event__title">${esc(e.title)}</p>
          ${e.note ? `<p class="event__note">${esc(e.note)}</p>` : ""}
          <p class="event__time">${pad(t.h)}:${pad(t.mi)}</p>
          <div class="event__date">
            <span class="event__side">${WEEKDAYS[t.weekday]}</span>
            <span class="event__day">${pad(t.d)}</span>
            <span class="event__side">Tháng ${t.mo}</span>
          </div>
          <p class="event__year">${t.y}</p>
          <p class="event__lunar">${esc(e.lunar || lunarOf(t))}</p>
        </div>`;
    }).join("");
    return section("su-kien", "Wedding invitation", "Trân Trọng Kính Mời", items, { leaves: true });
  }

  function renderCalendar() {
    const first = new Date(Date.UTC(W.y, W.mo - 1, 1)).getUTCDay();
    const days = new Date(Date.UTC(W.y, W.mo, 0)).getUTCDate();
    let cells = WEEKDAYS_SHORT.map((d, i) => `<span class="dow${i === 0 ? " sun" : ""}">${d}</span>`).join("");
    cells += "<span></span>".repeat(first);
    for (let d = 1; d <= days; d++) {
      const sun = (first + d - 1) % 7 === 0;
      cells += `<span class="${d === W.d ? "is-day" : sun ? "sun" : ""}">${d}</span>`;
    }

    const loc = C.locations[0] || {};
    const fmt = (ts) => new Date(ts).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
    const gcal = "https://calendar.google.com/calendar/render?" + new URLSearchParams({
      action: "TEMPLATE",
      text: `Đám cưới ${coupleShort}`,
      dates: `${fmt(W.ts)}/${fmt(W.ts + 4 * 3600e3)}`,
      details: `Lễ cưới ${C.groom.fullName} & ${C.bride.fullName}`,
      location: [loc.name, loc.address].filter(Boolean).join(", "),
    });

    return `
      <section class="section" id="ngay-cuoi">
        <div class="reveal-zoom">${photo(C.photos.date, "Ảnh ngày cưới", "date-photo")}</div>
        <div class="reveal">
          <p class="big-date">${W.y}.${pad(W.mo)}.${pad(W.d)}</p>
          <p class="muted" style="margin:0">${WEEKDAYS[W.weekday]}, ${time12(W)}</p>
        </div>
        <div class="calendar reveal">
          <p class="calendar__month">Tháng ${W.mo} · ${W.y}</p>
          <div class="calendar__grid">${cells}</div>
        </div>
        <div class="reveal">
          <div class="countdown" id="countdown">
            ${["ngày", "giờ", "phút", "giây"].map((l) => `<div class="countdown__box"><span class="countdown__num">00</span><span class="countdown__lbl">${l}</span></div>`).join("")}
          </div>
          <p class="countdown-text" id="countdown-text"></p>
          <a class="btn-line" href="${esc(gcal)}" target="_blank" rel="noopener">${ICON.cal}Lưu vào lịch</a>
        </div>
      </section>`;
  }

  function renderTrueLove() {
    return `
      <section class="truelove" aria-label="True love">
        <p class="truelove__word truelove__word--top reveal">TRUE</p>
        <div class="truelove__oval reveal-zoom" style="overflow:hidden;background:var(--red-hero)">
          ${photo(C.photos.trueLove, "", "photo-inner")}
        </div>
        <p class="truelove__word truelove__word--bottom reveal">LOVE</p>
      </section>`;
  }

  function renderLocations() {
    const items = C.locations.map((l) => {
      const q = l.mapQuery || l.address;
      const dir = l.mapLink || `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(q)}`;
      return `
        <div class="venue reveal">
          <p class="venue__name">${esc(l.name)}</p>
          <p class="venue__addr">${esc(l.address)}</p>
          <div class="map"><iframe title="Bản đồ ${esc(l.name)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"
            src="https://www.google.com/maps?q=${encodeURIComponent(q)}&output=embed"></iframe></div>
          <a class="btn-line" href="${esc(dir)}" target="_blank" rel="noopener">${ICON.pin}Chỉ đường</a>
        </div>`;
    }).join("");
    return section("dia-diem", "Location", "Địa Điểm", items);
  }

  function renderContacts() {
    const list = (C.contacts || []).filter((c) => c.phone);
    if (!list.length) return "";
    const digits = (p) => String(p).replace(/[^\d+]/g, "");
    const pretty = (p) => {
      const d = digits(p);
      return /^0\d{9}$/.test(d) ? `${d.slice(0, 4)} ${d.slice(4, 7)} ${d.slice(7)}` : p;
    };
    const items = list.map((c) => `
      <div class="contact">
        <div>
          <p class="contact__label">${esc(c.label)}</p>
          <p class="contact__name">${esc(c.name)}</p>
          <p class="contact__phone">${esc(pretty(c.phone))}</p>
        </div>
        <div class="contact__actions">
          <a class="icon-btn icon-btn--call" href="tel:${esc(digits(c.phone))}" aria-label="Gọi ${esc(c.label)}">${ICON.phone}</a>
          ${c.zalo ? `<a class="icon-btn icon-btn--zalo" href="https://zalo.me/${esc(digits(c.phone))}" target="_blank" rel="noopener" aria-label="Nhắn Zalo ${esc(c.label)}">Zalo</a>` : ""}
        </div>
      </div>`).join("");
    return section("lien-he", "Contact", "Liên Hệ", `
      <p class="muted reveal" style="margin:-12px auto 20px;max-width:320px">Cần hỗ trợ tìm đường hay thông tin gì, bạn cứ gọi cho chúng mình nhé.</p>
      <div class="contacts reveal">${items}</div>`);
  }

  function renderGifts() {
    const g = C.gifts;
    if (!g || g.show === false) return "";
    const items = g.accounts.map((a, i) => {
      const qr = a.qrImage ||
        (a.bankBin && a.number
          ? `https://img.vietqr.io/image/${encodeURIComponent(a.bankBin)}-${encodeURIComponent(a.number)}-compact.png?accountName=${encodeURIComponent(a.owner)}&addInfo=${encodeURIComponent("Mung cuoi")}`
          : "");
      return `
        <div class="gift${i === 0 ? " is-open" : ""}">
          <button class="gift__head" type="button" aria-expanded="${i === 0}">${esc(a.side)}${ICON.chevron}</button>
          <div class="gift__body"><div class="gift__inner"><div class="gift__content">
            ${g.showQR === false ? "" : `<div class="gift__qr">${qr ? `<img src="${esc(qr)}" alt="Mã QR chuyển khoản ${esc(a.side)}" loading="lazy" />` : "Mã QR"}</div>`}
            <p class="gift__owner">${esc(a.owner)}</p>
            <p class="gift__bank">${esc(a.bank)}</p>
            <span class="gift__num">${esc(a.number)}<button class="gift__copy" type="button" data-copy="${esc(a.number)}">Sao chép</button></span>
          </div></div></div>
        </div>`;
    }).join("");
    return section("mung-cuoi", "Account", "Gửi Gắm Yêu Thương", `
      <div class="prose reveal">${g.intro.map((p) => `<p>${esc(p)}</p>`).join("")}</div>
      <div class="gifts reveal">${items}</div>`, { leaves: true });
  }

  function renderGallery() {
    const list = C.gallery.length ? C.gallery : [""];
    return section("album", "Gallery", "Album Cưới", `
      <div class="gallery reveal">
        <div class="gallery__stage" id="g-stage">
          ${list.map((src, i) => `<div class="gallery__slide${i === 0 ? " is-active" : ""}">${photo(src, `Ảnh ${i + 1}`)}</div>`).join("")}
          <button class="gallery__nav gallery__nav--prev" type="button" aria-label="Ảnh trước">${ICON.prev}</button>
          <button class="gallery__nav gallery__nav--next" type="button" aria-label="Ảnh sau">${ICON.next}</button>
          <span class="gallery__count" id="g-count">1 / ${list.length}</span>
        </div>
        <div class="gallery__thumbs">
          ${list.map((src, i) => `<button class="gallery__thumb${i === 0 ? " is-active" : ""}" type="button" aria-label="Xem ảnh ${i + 1}">${photo(src, "")}</button>`).join("")}
        </div>
      </div>`);
  }

  function renderRsvp() {
    return section("xac-nhan", "R.S.V.P.", "Xác Nhận Tham Dự", `
      <div class="reveal">
        <p class="muted" style="margin:-10px 0 20px">${C.rsvp.deadline
          ? `Vui lòng xác nhận trước ngày ${esc(C.rsvp.deadline)} để chúng mình chuẩn bị chu đáo nhất.`
          : "Sự hiện diện của bạn là niềm vui lớn của chúng mình."}</p>
        <button class="btn-white" type="button" id="rsvp-open">${ICON.check}Gửi xác nhận</button>
      </div>`);
  }

  function renderWishes() {
    return section("so-luu-but", "Wishes", "Sổ Lưu Bút", `
      <div class="wishes reveal">
        <form class="form wishes__form" id="wish-form" novalidate>
          <div class="field"><input class="input" name="name" maxlength="60" placeholder="Tên của bạn" required /></div>
          <div class="field"><textarea class="input" name="message" maxlength="500" placeholder="Gửi lời chúc đến cô dâu chú rể..." required></textarea></div>
          <button class="btn-red" type="submit">Gửi lời chúc</button>
        </form>
        <div class="wishes__board" aria-live="polite">
          <p class="wishes__count" id="wish-count"></p>
          <div class="wishes__viewport" id="wish-viewport" tabindex="0" aria-label="Lời chúc của khách mời">
            <div class="wishes__track" id="wish-track"></div>
          </div>
        </div>
        ${demoNote()}
      </div>`, { leaves: true });
  }

  function renderFinal() {
    return `
      <section class="final">
        <div class="reveal-zoom">${photo(C.photos.final, "Ảnh cưới")}</div>
        <div class="thanks reveal">
          <p class="thanks__script">Thank you</p>
          <p class="thanks__text">${esc(C.thanks)}</p>
          <p class="thanks__names">${esc(C.groom.shortName)}<span class="thanks__amp">&amp;</span>${esc(C.bride.shortName)}</p>
        </div>
      </section>
      <footer class="footer">${W.d}.${W.mo}.${W.y} · Made with ♥</footer>`;
  }

  const demoNote = () => (C.rsvp.endpoint ? "" :
    `<p class="demo-note">Chế độ thử: chưa kết nối Google Sheet, dữ liệu chỉ lưu trên trình duyệt này. Xem README.md để kết nối.</p>`);

  /* ---------------------------------------------------------------- */
  /* 3. Tương tác                                                     */
  /* ---------------------------------------------------------------- */
  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("is-show");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => t.classList.remove("is-show"), 2200);
  }

  function setupReveal() {
    const els = $$(".reveal, .reveal-zoom");
    if (!("IntersectionObserver" in window)) return els.forEach((e) => e.classList.add("is-in"));
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add("is-in");
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    els.forEach((e) => io.observe(e));
  }

  function setupCountdown() {
    const nums = $$("#countdown .countdown__num");
    const text = $("#countdown-text");
    const names = `${C.groom.fullName} và ${C.bride.fullName}`;
    const tick = () => {
      let s = Math.max(0, Math.floor((W.ts - Date.now()) / 1000));
      const v = [Math.floor(s / 86400), Math.floor((s % 86400) / 3600), Math.floor((s % 3600) / 60), s % 60];
      nums.forEach((n, i) => (n.textContent = pad(v[i])));
      text.textContent = s > 0
        ? `Còn ${v[0]} ngày nữa là đến đám cưới của ${names}.`
        : `Hôn lễ của ${names} đã diễn ra. Cảm ơn bạn đã chung vui!`;
      return s;
    };
    if (tick() > 0) {
      const id = setInterval(() => { if (tick() <= 0) clearInterval(id); }, 1000);
    }
  }

  function setupGifts() {
    $$(".gift__head").forEach((btn) =>
      btn.addEventListener("click", () => {
        const g = btn.closest(".gift");
        g.classList.toggle("is-open");
        btn.setAttribute("aria-expanded", g.classList.contains("is-open"));
      }));
    $$(".gift__qr img").forEach((img) => img.addEventListener("error", () => (img.parentNode.textContent = "Mã QR")));
    $$("[data-copy]").forEach((b) =>
      b.addEventListener("click", async () => {
        const v = b.dataset.copy;
        try {
          await navigator.clipboard.writeText(v);
        } catch {
          const ta = Object.assign(document.createElement("textarea"), { value: v });
          document.body.appendChild(ta);
          ta.select();
          document.execCommand("copy");
          ta.remove();
        }
        toast("Đã sao chép số tài khoản");
      }));
  }

  function setupGallery() {
    const slides = $$(".gallery__slide");
    const thumbs = $$(".gallery__thumb");
    const count = $("#g-count");
    const stage = $("#g-stage");
    let cur = 0, timer;
    const go = (i) => {
      cur = (i + slides.length) % slides.length;
      slides.forEach((s, k) => s.classList.toggle("is-active", k === cur));
      thumbs.forEach((t, k) => t.classList.toggle("is-active", k === cur));
      // chỉ cuộn dải ảnh nhỏ, không kéo cả trang
      const strip = thumbs[cur].parentNode;
      strip.scrollTo({ left: thumbs[cur].offsetLeft - (strip.clientWidth - thumbs[cur].offsetWidth) / 2, behavior: "smooth" });
      count.textContent = `${cur + 1} / ${slides.length}`;
    };
    const auto = () => { clearInterval(timer); timer = setInterval(() => go(cur + 1), 4500); };
    const user = (i) => { go(i); auto(); };
    $(".gallery__nav--prev").addEventListener("click", () => user(cur - 1));
    $(".gallery__nav--next").addEventListener("click", () => user(cur + 1));
    thumbs.forEach((t, i) => t.addEventListener("click", () => user(i)));

    // vuốt trái/phải
    let x0 = null;
    stage.addEventListener("pointerdown", (e) => (x0 = e.clientX));
    stage.addEventListener("pointerup", (e) => {
      if (x0 === null) return;
      const dx = e.clientX - x0;
      x0 = null;
      if (Math.abs(dx) > 40) user(cur + (dx < 0 ? 1 : -1));
      else {
        const img = slides[cur].querySelector(".photo:not(.is-empty) img");
        if (img && !e.target.closest(".gallery__nav")) openLightbox(img.src);
      }
    });
    if (slides.length > 1) auto();
  }

  function openLightbox(src) {
    const lb = $("#lightbox");
    $("img", lb).src = src;
    lb.classList.add("is-open");
    lb.setAttribute("aria-hidden", "false");
  }
  function setupLightbox() {
    const lb = $("#lightbox");
    const close = () => { lb.classList.remove("is-open"); lb.setAttribute("aria-hidden", "true"); };
    lb.addEventListener("click", (e) => { if (e.target !== $("img", lb)) close(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") { close(); closeModal(); } });
  }

  /* ---------- Gửi dữ liệu (Google Sheet hoặc chế độ thử) ---------- */
  const LS_KEY = "wedding_wishes";
  const localWishes = () => { try { return JSON.parse(localStorage.getItem(LS_KEY)) || []; } catch { return []; } };

  async function send(data) {
    if (!C.rsvp.endpoint) {
      if (data.message) localStorage.setItem(LS_KEY, JSON.stringify([{ name: data.name, message: data.message }, ...localWishes()].slice(0, 100)));
      if (data.type === "rsvp") localStorage.setItem("wedding_rsvp", JSON.stringify(data));
      await new Promise((r) => setTimeout(r, 400));
      return;
    }
    // Apps Script không trả CORS cho POST nên dùng no-cors (gửi được, không đọc được phản hồi)
    await fetch(C.rsvp.endpoint, { method: "POST", mode: "no-cors", body: new URLSearchParams(data) });
  }

  /* ---------- Sổ lưu bút: băng lời chúc chạy dọc ---------- */
  const MAX_WISHES = C.rsvp.maxWishes || 10;
  const AVATAR_COLORS = ["#8b2e2e", "#b0706a", "#b8893f", "#6d0b10", "#a2291d", "#7a4b3a"];
  let wishesData = [];

  function wishItem(w, isNew = false) {
    const div = document.createElement("div");
    div.className = "wish" + (isNew ? " is-new" : "");
    const name = String(w.name || "").trim();
    const av = document.createElement("span");
    av.className = "wish__avatar";
    av.textContent = ([...name][0] || "♥").toUpperCase();
    av.style.background = AVATAR_COLORS[[...name].reduce((h, ch) => h + ch.codePointAt(0), 0) % AVATAR_COLORS.length];
    const body = document.createElement("div");
    const n = document.createElement("p");
    n.className = "wish__name";
    n.textContent = name;
    const m = document.createElement("p");
    m.className = "wish__msg";
    m.textContent = w.message;
    body.append(n, m);
    div.append(av, body);
    return div;
  }

  function drawWishes(highlightFirst = false) {
    const vp = $("#wish-viewport"), track = $("#wish-track"), count = $("#wish-count");
    track.classList.remove("is-running");
    track.style.animationDuration = "";
    vp.classList.remove("is-scrolling");
    track.replaceChildren();
    if (!wishesData.length) {
      count.textContent = "";
      track.innerHTML = '<p class="wishes__empty">Hãy là người đầu tiên gửi lời chúc nhé ♥</p>';
      return;
    }
    count.textContent = `♥ ${wishesData.length >= 200 ? "200+" : wishesData.length} lời chúc`;
    const shown = wishesData.slice(0, MAX_WISHES);
    shown.forEach((w, i) => track.appendChild(wishItem(w, highlightFirst && i === 0)));

    // Chỉ chạy khi nội dung cao hơn khung: nhân đôi danh sách để chạy vòng liền mạch
    requestAnimationFrame(() => {
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      if (track.scrollHeight <= vp.clientHeight + 4) return;
      shown.forEach((w) => {
        const copy = wishItem(w);
        copy.setAttribute("aria-hidden", "true");
        track.appendChild(copy);
      });
      const half = track.scrollHeight / 2;
      track.style.animationDuration = `${Math.max(12, half / 24).toFixed(1)}s`; // ~24px mỗi giây
      track.classList.add("is-running");
      vp.classList.add("is-scrolling");
    });
  }

  function addWish(w) {
    wishesData.unshift({ name: w.name, message: w.message });
    drawWishes(true);
  }

  async function loadWishes() {
    try {
      if (C.rsvp.endpoint) {
        const res = await fetch(`${C.rsvp.endpoint}?action=wishes`);
        wishesData = (await res.json()).wishes || [];
      } else wishesData = localWishes();
    } catch (e) {
      console.warn("Không tải được lời chúc", e);
    }
    drawWishes();
    document.fonts?.ready.then(() => drawWishes());
    let lastW = innerWidth, t;
    addEventListener("resize", () => {
      if (innerWidth === lastW) return; // bỏ qua khi thanh địa chỉ mobile ẩn/hiện
      lastW = innerWidth;
      clearTimeout(t);
      t = setTimeout(() => drawWishes(), 300);
    });
  }

  function setupWishes() {
    const form = $("#wish-form");
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const data = { type: "wish", name: form.name.value.trim(), message: form.message.value.trim() };
      if (!data.name || !data.message) return toast("Bạn nhập tên và lời chúc giúp mình nhé");
      const btn = $("button", form);
      btn.disabled = true;
      try {
        await send(data);
        addWish(data);
        form.reset();
        toast("Cảm ơn lời chúc của bạn ♥");
      } catch {
        toast("Gửi chưa được, bạn thử lại nhé");
      } finally {
        btn.disabled = false;
      }
    });
    loadWishes();
  }

  /* ---------- Xác nhận tham dự ---------- */
  function rsvpFormHtml() {
    return `
      <button class="modal__close" type="button" aria-label="Đóng">✕</button>
      <p class="kicker" style="text-align:center">R.S.V.P.</p>
      <h2 class="title" id="rsvp-title">Xác Nhận Tham Dự</h2>
      <form class="form" id="rsvp-form" novalidate>
        <div class="field"><label for="r-name">Họ và tên *</label><input class="input" id="r-name" name="name" maxlength="60" autocomplete="name" required /></div>
        <div class="field"><label for="r-phone">Số điện thoại</label><input class="input" id="r-phone" name="phone" maxlength="20" inputmode="tel" autocomplete="tel" /></div>
        <div class="field"><span class="field__label">Bạn là khách của</span>
          <div class="choices">
            <label class="choice"><input type="radio" name="side" value="Nhà trai" checked /><span>Nhà trai</span></label>
            <label class="choice"><input type="radio" name="side" value="Nhà gái" /><span>Nhà gái</span></label>
          </div></div>
        <div class="field"><span class="field__label">Bạn sẽ đến chứ?</span>
          <div class="choices">
            <label class="choice"><input type="radio" name="attend" value="Có" checked /><span>Mình sẽ đến</span></label>
            <label class="choice"><input type="radio" name="attend" value="Không" /><span>Rất tiếc, không thể</span></label>
          </div></div>
        <div class="field" id="r-guests-field"><label for="r-guests">Số người tham dự</label>
          <select class="input" id="r-guests" name="guests">${[1, 2, 3, 4, 5].map((n) => `<option value="${n}">${n} người</option>`).join("")}<option value="6+">Từ 6 người</option></select></div>
        <div class="field"><label for="r-msg">Lời nhắn</label><textarea class="input" id="r-msg" name="message" maxlength="500" placeholder="Gửi lời chúc đến cô dâu chú rể..."></textarea></div>
        <button class="btn-red" type="submit">Gửi xác nhận</button>
        ${demoNote().replace("demo-note", "demo-note form__note")}
      </form>`;
  }

  function openModal() {
    const m = $("#rsvp-modal");
    const sheet = $(".modal__sheet", m);
    sheet.innerHTML = rsvpFormHtml();
    m.classList.add("is-open");
    m.setAttribute("aria-hidden", "false");
    document.body.classList.add("locked");
    $(".modal__close", sheet).addEventListener("click", closeModal);
    const form = $("#rsvp-form");
    form.addEventListener("change", () => ($("#r-guests-field").style.display = form.attend.value === "Có" ? "" : "none"));
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(form));
      data.type = "rsvp";
      data.name = data.name.trim();
      if (!data.name) { form.name.focus(); return toast("Bạn cho mình xin tên nhé"); }
      if (data.attend !== "Có") data.guests = "0";
      const btn = $("button[type=submit]", form);
      btn.disabled = true;
      btn.textContent = "Đang gửi...";
      try {
        await send(data);
        sheet.innerHTML = `
          <button class="modal__close" type="button" aria-label="Đóng">✕</button>
          <div class="done">
            <div class="done__icon">♥</div>
            <h2 class="title">Cảm ơn ${esc(data.name)}!</h2>
            <p class="muted">${data.attend === "Có"
              ? "Chúng mình đã nhận được xác nhận. Hẹn gặp bạn trong ngày vui nhé!"
              : "Cảm ơn bạn đã báo cho chúng mình. Mong sớm được gặp bạn!"}</p>
          </div>`;
        $(".modal__close", sheet).addEventListener("click", closeModal);
        if (data.message) addWish(data);
      } catch {
        btn.disabled = false;
        btn.textContent = "Gửi xác nhận";
        toast("Gửi chưa được, bạn thử lại nhé");
      }
    });
    setTimeout(() => form.name.focus(), 300);
  }
  function closeModal() {
    const m = $("#rsvp-modal");
    if (!m.classList.contains("is-open")) return;
    m.classList.remove("is-open");
    m.setAttribute("aria-hidden", "true");
    document.body.classList.remove("locked");
  }

  /* ---------- Nhạc nền ---------- */
  let audio = null;
  function setupMusic() {
    const btn = $("#music");
    if (!C.music) return;
    audio = new Audio(C.music);
    audio.loop = true;
    audio.preload = "auto";
    btn.classList.add("is-ready");
    const sync = () => btn.classList.toggle("is-playing", !audio.paused);
    audio.addEventListener("play", sync);
    audio.addEventListener("pause", sync);
    audio.addEventListener("error", () => btn.classList.remove("is-ready"));
    btn.addEventListener("click", () => (audio.paused ? audio.play().catch(() => {}) : audio.pause()));
  }

  /* ---------- Cánh hoa rơi ---------- */
  function startPetals() {
    if (!C.effects.petals || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cv = $("#petals");
    const ctx = cv.getContext("2d");
    const colors = ["#c0392b", "#e07a6f", "#f2b8a8", "#e3bf80", "#a8231b"];
    let w, h, dpr;
    const resize = () => {
      dpr = Math.min(devicePixelRatio || 1, 2);
      w = cv.width = innerWidth * dpr;
      h = cv.height = innerHeight * dpr;
    };
    resize();
    addEventListener("resize", resize);
    const mk = (top) => ({
      x: Math.random() * w,
      y: top ? -20 * dpr : Math.random() * h,
      r: (5 + Math.random() * 6) * dpr,
      vy: (0.35 + Math.random() * 0.6) * dpr,
      sway: Math.random() * Math.PI * 2,
      rot: Math.random() * Math.PI,
      vr: (Math.random() - 0.5) * 0.03,
      c: colors[(Math.random() * colors.length) | 0],
      a: 0.45 + Math.random() * 0.4,
    });
    const petals = Array.from({ length: innerWidth < 600 ? 12 : 20 }, () => mk(false));
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of petals) {
        p.sway += 0.015;
        p.y += p.vy;
        p.x += Math.sin(p.sway) * 0.6 * dpr;
        p.rot += p.vr;
        if (p.y > h + 20 * dpr) Object.assign(p, mk(true));
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = p.a;
        ctx.fillStyle = p.c;
        ctx.beginPath();
        ctx.moveTo(0, -p.r);
        ctx.bezierCurveTo(p.r * 0.9, -p.r * 0.6, p.r * 0.7, p.r * 0.6, 0, p.r);
        ctx.bezierCurveTo(-p.r * 0.7, p.r * 0.6, -p.r * 0.9, -p.r * 0.6, 0, -p.r);
        ctx.fill();
        ctx.restore();
      }
      if (!document.hidden) requestAnimationFrame(draw);
    };
    document.addEventListener("visibilitychange", () => { if (!document.hidden) requestAnimationFrame(draw); });
    requestAnimationFrame(draw);
  }

  /* ---------- Mở thiệp ---------- */
  function setupCover() {
    $("#open-btn").addEventListener("click", () => {
      $("#cover").classList.add("is-open");
      document.body.classList.remove("locked");
      window.scrollTo(0, 0);
      if (audio) audio.play().catch(() => {});
      setTimeout(startPetals, 600);
      setTimeout(() => $("#cover").remove(), 1200);
    });
  }

  /* ---------------------------------------------------------------- */
  /* Khởi chạy                                                        */
  /* ---------------------------------------------------------------- */
  renderCover();
  $("#app").innerHTML = [
    renderHero(),
    renderInvitation(),
    renderFamilies(),
    renderProfiles(),
    renderEvents(),
    renderCalendar(),
    renderTrueLove(),
    renderLocations(),
    renderContacts(),
    renderGifts(),
    renderGallery(),
    renderRsvp(),
    renderWishes(),
    renderFinal(),
  ].join("");

  wirePhotos();
  setupCover();
  setupReveal();
  setupCountdown();
  setupGifts();
  setupGallery();
  setupLightbox();
  setupWishes();
  setupMusic();
  $("#rsvp-open").addEventListener("click", openModal);
  $("#rsvp-modal").addEventListener("click", (e) => { if (e.target.id === "rsvp-modal") closeModal(); });
})();
