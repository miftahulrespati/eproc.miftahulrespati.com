// Navbar + sidebar bersama untuk semua halaman mockup.
(() => {
  const here = document.body.dataset.page;
  const ic = (n) => `<span class="mi" aria-hidden="true">${n}</span>`;
  // [label, icon, halaman | [anak]]; "" = belum ada mockup; anak: [label, halaman, tag BARU/ENHANCE]
  // Menu asli diambil dari API per role, susunan ini perkiraan dari folder app/admin.
  const MENU = [
    ["Daftar Fitur Phase 2", "fact_check", "index.html"],
    ["Dashboard", "home", ""],
    ["Purchase Requisition", "description", [["Purchase Requisition", "pr.html", "ENHANCE"], ["FPD", ""], ["PR Outstanding", "rfq-from-pr.html", "ENHANCE"]]],
    ["Pengadaan", "gavel", [["Request for Quotation", "rfq.html", "ENHANCE"], ["Negosiasi", ""], ["Winner Determination", ""], ["Purchase Order", "po.html", "ENHANCE"], ["Kontrak", ""]]],
    ["Penyedia Barang dan Jasa", "groups", [["Daftar Vendor", ""], ["Evaluasi Vendor", ""], ["Performa Vendor", "performa-vendor.html", "BARU"], ["Notifikasi Vendor", ""]]],
    ["Laporan", "bar_chart", [["PR to GR", "report-pr-to-gr.html", "ENHANCE"], ["Analisa Harga", "analisa-harga.html", "BARU"], ["PR to Invoice", ""], ["PR to Payment", ""]]],
    ["Master Data", "storage", [["Kalender, Cut-off & Threshold", "master-data.html", "BARU"], ["Item Group Price Agreement", "price-agreement.html", "ENHANCE"], ["Tabel Master", ""]]],
    ["Pengaturan", "settings", ""],
  ];
  const link = (label, href, icon, tag) =>
    `<a href="${href || "#"}" class="${href === here ? "on" : href ? "" : "off"}">${ic(icon)}<span>${label}</span>${tag ? `<i class="app-new">${tag}</i>` : ""}</a>`;
  const menu = MENU.map(([label, icon, to]) => {
    if (!Array.isArray(to)) return link(label, to, icon);
    const act = to.some((c) => c[1] === here);
    return `<details class="${act ? "on" : ""}"${act ? " open" : ""}><summary>${ic(icon)}<span>${label}</span>${ic("expand_more")}</summary>${to.map((c) => link(c[0], c[1], "chevron_right", c[2])).join("")}</details>`;
  }).join("");

  document.body.insertAdjacentHTML("afterbegin", `
<header class="app-bar">
  <button id="appBurger" aria-label="Buka menu">${ic("menu")}</button>
  <div class="app-logo">e</div>
  <div class="app-brand"><b>E-Procurement</b><small>PT. Contoh Group</small></div>
  <div class="app-sp"></div>
  <button class="app-pill">${ic("business")} CMI0 ${ic("arrow_drop_down")}</button>
  <button class="app-pill">ID ${ic("arrow_drop_down")}</button>
  <button class="app-bell" aria-label="Notifikasi">${ic("notifications")}<i>3</i></button>
  <div class="app-user"><span class="app-av">${ic("account_circle")}</span><div>Admin Procurement<small>Admin</small></div></div>
</header>
<div class="app-shade" id="appShade"></div>
<aside class="app-side"><nav>${menu}</nav><div class="app-foot">© 2026 PT. Contoh Group<br>Version mockup phase 2<br>System Online</div></aside>
<div class="app-toast" id="appToast"></div>`);

  const toggle = () => document.body.classList.toggle("app-open");
  document.getElementById("appBurger").onclick = toggle;
  document.getElementById("appShade").onclick = toggle;
  let timer;
  document.querySelector(".app-side").addEventListener("click", (e) => {
    if (!e.target.closest("a.off")) return;
    e.preventDefault();
    const t = document.getElementById("appToast");
    t.textContent = "Menu ini belum ada mockupnya";
    t.style.display = "block";
    clearTimeout(timer);
    timer = setTimeout(() => (t.style.display = "none"), 1800);
  });
})();
