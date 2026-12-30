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
