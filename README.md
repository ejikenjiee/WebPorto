# Portofolio Kenzie Ademar Misba

Situs statis, 1 file HTML + CSS/JS bawaan (tanpa dependensi). Foto: WebP, total < 1MB.

## Menjalankan

```bash
cd portfolio
python3 -m http.server 8080
# buka http://localhost:8080
```

## Foto

Sumber: folder Drive "Bahan porto" (9 foto). Sudah dikonversi ke WebP di `assets/`:

- `foto-profil.webp` — hero (Avatar.jpg, 800px)
- `foto-1.webp` … `foto-8.webp` — galeri (1200px, crop persegi via CSS)

Menambah/mengganti foto: convert ke WebP, taruh di `assets/`, lalu ubah
`<img src="...">` di `index.html`.

```bash
cwebp -resize 1200 0 sumber.jpg -q 80 -o assets/foto-N.webp
```

## Ganti placeholder

Section **Kontak** memakai handle Instagram dan email placeholder
(`@kenzie`, `hello@kenzie.id`). Ganti dengan yang asli di `index.html`.
