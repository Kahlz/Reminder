# TugasReminder

Aplikasi web statis untuk mencatat tugas perkuliahan (tugas / ujian / praktikum) beserta tanggalnya. Aplikasi menampilkan status tiap item: **besok** jika jatuh tempo besok, **lewat** jika sudah lewat tanggalnya.

## Fitur

- Input: nama mata kuliah + jenis (Tugas / Ujian / Praktikum) + tanggal
- Status otomatis: `sekarang` (hari ini), `besok`, `lewat`
- Simpan di `localStorage` browser — tidak ada server / build step
- Responsive, dark mode

## Teknologi

- Vanilla HTML / CSS / JavaScript (single `index.html`)
- localStorage
- No framework, no build step

## Jalankan

Buka `index.html` langsung di browser, atau deploy ke GitHub Pages.

## Deploy (GitHub Pages)

CI di `.github/workflows/pages.yml` — deploy otomatis saat push ke `main`.

## Arsitektur

```mermaid
flowchart LR
  A[index.html] --> B[localStorage<br>key: tugas-reminder]
  B --> C[render status<br>sekarang / besok / lewat]
  D[.github/workflows/pages.yml] --> E[GitHub Pages<br>actions/deploy-pages]
  A --> E
```

- `index.html` — satu-satunya asset; berisi markup + CSS + JS.
- Data disimpan di `localStorage` (client-side, per browser).
- Status (`sekarang` / `besok` / `lewat`) dihitung di JS saat render, tidak disimpan.
- GitHub Pages via Actions deploy `index.html` setelah push.
