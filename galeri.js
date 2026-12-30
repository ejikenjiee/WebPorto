// Tambah foto: taruh file .webp di assets/, lalu tambah satu baris di bawah.
const GALERI = [
  "foto-1.webp",
  "foto-2.webp",
  "foto-3.webp",
  "foto-4.webp",
  "foto-5.webp",
  "foto-6.webp",
  "foto-7.webp",
  "foto-8.webp",
];
document.querySelector("#galeri-list").innerHTML = GALERI.map(
  (f, i) =>
    `<div class="slot"><img src="assets/${f}" alt="Foto kegiatan ${i + 1}" loading="lazy" onerror="this.outerHTML='Slot kosong'"></div>`
).join("");

// Lightbox: klik foto → preview penuh
(function () {
  const css = document.createElement("style");
  css.textContent =
    ".lb{position:fixed;inset:0;z-index:100;display:flex;align-items:center;justify-content:center;background:rgba(15,12,8,.92);opacity:0;pointer-events:none;transition:opacity .25s}" +
    ".lb.on{opacity:1;pointer-events:auto}" +
    ".lb img{max-width:92vw;max-height:88vh;border-radius:12px;box-shadow:0 20px 60px rgba(0,0,0,.6);transform:scale(.94);transition:transform .25s}" +
    ".lb.on img{transform:scale(1)}" +
    ".lb .x{position:absolute;top:16px;right:20px;background:none;border:0;color:#f3ede2;font-size:34px;line-height:1;cursor:pointer;padding:8px}" +
    ".lb .cap{position:absolute;bottom:18px;left:0;right:0;text-align:center;color:#a89e8d;font:13px system-ui,sans-serif}" +
    "@media(prefers-reduced-motion:reduce){.lb,.lb img{transition:none}}";
  document.head.appendChild(css);
  const lb = document.createElement("div");
  lb.className = "lb";
  lb.setAttribute("role", "dialog");
  lb.setAttribute("aria-modal", "true");
  lb.setAttribute("aria-label", "Pratinjau foto");
  lb.innerHTML = '<button class="x" aria-label="Tutup">&times;</button><img alt=""><div class="cap"></div>';
  document.body.appendChild(lb);
  const img = lb.querySelector("img");
  const cap = lb.querySelector(".cap");
  const open = (src, alt) => {
    img.src = src;
    img.alt = alt || "";
    cap.textContent = alt || "";
    lb.classList.add("on");
    document.body.style.overflow = "hidden";
  };
  const close = () => {
    lb.classList.remove("on");
    document.body.style.overflow = "";
  };
  document.getElementById("galeri-list").addEventListener("click", (e) => {
    const t = e.target.closest("img");
    if (t && t.src) open(t.src, t.alt);
  });
  lb.addEventListener("click", (e) => {
    if (e.target === lb || e.target.classList.contains("x")) close();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lb.classList.contains("on")) close();
  });
})();
