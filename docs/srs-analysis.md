# Analisis SRS dan Catatan Riset

**Dokumen yang dianalisis:** `Literary_Hub_SRS.md` v1.0 (30 November 2026)
**Tanggal analisis:** 2 Desember 2026
**Status:** catatan kerja untuk tim, bukan persetujuan instruktur

---

## 1. Ringkasan eksekutif

SRS ini di atas rata-rata untuk proyek mata kuliah: requirement-nya bernomor, punya acceptance criteria, memisahkan Must/Should/Could, dan sadar bahwa kewajiban akademik tidak boleh dinegosiasikan oleh tim teknis. Informasi arsitektur juga sudah benar sejak awal: static site, konten berbasis file, tanpa backend, tanpa akun pembaca.

Masalah utamanya bukan kekurangan requirement, melainkan **ketegangan antara tiga hal yang belum diputuskan**: identitas nyata empat kontributor, kepastian isi portofolio dari dosen, dan gaya sitasi. Ketiganya adalah *launch blocker* yang tidak bisa diselesaikan dengan kode. Risiko terbesar proyek ini bukan performa atau aksesibilitas; risikonya adalah situs yang secara teknis selesai tetapi tidak memenuhi syarat akademik karena isi atau identitas belum tersedia.

Semua requirement Must sudah dipetakan ke implementasi di repo ini. Yang belum ada adalah **isi final**, bukan fitur.

**Kepercayaan:** Tinggi untuk analisis dokumen dan pemetaan requirement. Sedang untuk klaim kesiapan rilis, karena bukti pengujian lapangan belum ada.

---

## 2. Yang sudah kuat

1. **Traceability.** Setiap kewajiban handout dipetakan ke FR/NFR dan ke test T01–T16 (§10). Ini jarang ditemukan di proyek mahasiswa dan membuat review dosen jauh lebih mudah.
2. **Pemisahan tipe konten.** `critical-analysis`, `academic-reflection`, `literary-encounter`, `editorial`, `final-conclusion` memisahkan karya publik dari kewajiban portofolio. Editorial tidak bisa menggantikan kesimpulan kelompok (FR-007 vs FR-010).
3. **Aturan editorial eksplisit.** BR-01 sampai BR-12 menjelaskan bahasa, sitasi, independensi tulisan, persetujuan NIM, dan larangan fabrikasi. Ini lebih matang daripada spesifikasi teknisnya.
4. **Peringatan OD-04 jujur.** SRS mengakui handout melompat dari bagian 2 ke 4 dan memetakan lima topik ke empat kategori. Tim tidak menutupi ambiguitas ini.
5. **Aksesibilitas sebagai acceptance criteria.** NFR-004 dan NFR-010 menempatkan keyboard, fokus, kontras, target 24 px, dan reduced motion sejak awal, bukan sebagai audit setelah rilis.
6. **Kontrol biaya.** Static output, tanpa database/API, font self-hosted, peta tanpa tile server. Ini konsisten dengan target biaya nol.

---

## 3. Temuan kritis dan ambigu

| # | Temuan | Bukti | Dampak | Tindakan |
|---|---|---|---|---|
| 1 | **Isi dan identitas belum ada** | OD-01, §12.1; §11.2 definition of done | Situs bisa dibangun tetapi tidak boleh dirilis | Ganti 15 file demo, nama, NIM, bio sebelum 18 Des |
| 2 | **NIM publik vs privasi** | FR-001 mewajibkan NIM di Home; BR-09 melarang NIM masuk search index dan metadata | Pelanggaran privasi jika NIM diindeks mesin pencari | ID di Home dan halaman penulis diberi `data-pagefind-ignore`; preview memakai `noindex`; persetujuan tertulis tetap wajib |
| 3 | **Lima topik, empat kategori** | §5.1 vs FR-022; OD-04 | Dosen bisa membaca “empat kategori” secara harfiah | Situs memakai lima kategori publik dengan pemetaan eksplisit; konfirmasi ke dosen |
| 4 | **Gaya sitasi belum final** | OD-03; BR-07 | Konversi MLA → Chicago menyentuh semua Works Cited | Baseline MLA dipakai; jangan campur gaya dalam satu artikel |
| 5 | **Karya sebelumnya tidak tersedia** | OD-02 | Portofolio mungkin tidak memenuhi syarat arsip coursework | Konfirmasi dosen apakah analisis baru boleh menggantikan |
| 6 | **Versi runtime tidak dipatok** | §9.4 menyarankan pin, tetapi tidak menyebut versi | Build bisa rusak saat dependensi naik | Astro 6.4.8 + Vite 7.3.8 dipatok; lihat §5 |
| 7 | **Peta “global” dengan lima lokasi** | FR-014; OD-06 | Ekspektasi cakupan global tidak terpenuhi | Nyatakan cakupan sebagai “lima lokasi terverifikasi”, bukan peta dunia lengkap |
| 8 | **Deploy belum ada** | NFR-007, NFR-011; OD-07 | URL publik, HTTPS, dan 404 nyata belum terbukti | Deploy ke Vercel, uji 404, catat kuota |
| 9 | **Bukti kualitas belum ada** | §10.2 “planned, not executed” | Klaim WCAG/Lighthouse belum bisa dibuat | Jalankan T11–T16 dan simpan tanggal, alat, hasil |
| 10 | **Editorial vs kesimpulan** | BR-05, BR-06 | Editorial bisa keliru dianggap pengganti kesimpulan | Dua file terpisah; route dan anchor berbeda |

### Catatan tentang demo content

Repo ini sengaja mengisi 15 publikasi contoh agar desain dan build bisa diuji. Semua nama, NIM, dan esai adalah **materi sintetis**, bukan klaim fakta. Selama `demoMode: true`:

- banner merah tampil di setiap halaman;
- setiap halaman mengirim `meta robots: noindex`;
- `robots.txt` menolak seluruh crawler;
- sitemap difilter kosong.

Ini mencegah konten demo diindeks. **Jangan matikan `demoMode` sebelum isi asli menggantikan demo.**

---

## 4. Pemetaan kepatuhan akademik

| Kewajiban handout | Requirement SRS | Implementasi |
|---|---|---|
| Home: identitas, tema, menu | FR-001, FR-002 | `/` dengan roster empat nama + NIM, misi, lima navigasi + search |
| Course portfolio A–D | FR-003–005, 012, 022 | 5 analisis: Morrison (A), Adichie (B), Ghosh (C), Nguyen (D-media), Ishiguro (D-digital) |
| Group reflection | FR-008, BR-03 | 4 `academic-reflection`, masing-masing satu penulis |
| Individual literary encounter | FR-009, BR-04 | 4 `literary-encounter`, opsi A/B tercatat |
| Final conclusion | FR-010, BR-05 | `conclusion.md`, dirender di `/about#conclusion` |
| Podcast atau featured blog | FR-007, BR-06 | Satu `editorial` featured, tampil di Home dan `/articles` |
| Sitasi dan independensi | FR-012, BR-07/08 | Works Cited MLA di setiap analisis; tidak ada sitasi fiktif |
| Digital humanities | FR-014–017, 023 | Peta Leaflet + filter + daftar teks setara; share; reveal halus |
| Submission HEBAT | BR-12 | Di luar kode; checklist di README |

**Gap yang tidak bisa diverifikasi dari repo:** persetujuan dosen atas OD-02/03/04, kepemilikan hak atas gambar, dan kebenaran bukti lokasi peta. SRS sudah menyatakan hal ini; jangan mengklaim sebaliknya.

---

## 5. Temuan riset teknis

### 5.1 Astro: versi dan Node

Riset dokumentasi Astro menunjukkan hal yang tidak tercantum di SRS: **Astro 7 mensyaratkan Node.js ≥ 22.23.4**, sedangkan mesin pengembangan ini memakai 22.23.1. Karena itu proyek dipatok ke **Astro 6.4.8** (Node ≥ 22.12), bukan versi terbaru.

- Content Collections memakai Content Layer API: `glob()` loader, schema Zod, `render()` dari `astro:content`, dan `getStaticPaths()` (§9.1 sudah benar).
- Jika tim menaikkan Node ke ≥ 22.23.4, migrasi ke Astro 7 bisa dilakukan terpisah; tidak ada kebutuhan fitur Astro 7 di rilis ini.

Sumber: [Astro Docs, 2026] — Install and setup; Content Collections. https://docs.astro.build/en/install-and-setup/ ; https://docs.astro.build/en/guides/content-collections/

**Kepercayaan:** Tinggi (dokumentasi resmi).

### 5.2 Tailwind 4 dan konflik Vite

Tailwind 4 diintegrasikan lewat `@tailwindcss/vite`, sesuai anjuran resmi Astro ≥ 5.2. Namun ada jebakan versi: `@tailwindcss/vite@4.3.5` mengizinkan Vite 5–8, dan npm memasang **Vite 8** di dalam plugin sementara Astro 6 memakai **Vite 7**. Build gagal dengan:

```
Missing field `tsconfigPaths` on BindingViteResolvePluginConfig.resolveOptions
```

Solusinya adalah mematok `vite@^7.3.8` di root agar plugin dan Astro memakai instance yang sama. Ini sudah diterapkan dan build lolos. Jangan menghapus pin ini tanpa menguji ulang.

Sumber: [Astro Docs, 2026] — Styling / Tailwind. https://docs.astro.build/en/guides/styling/ ; [Tailwind CSS, 2026] — Astro installation. https://tailwindcss.com/docs/installation/framework-guides/astro

**Kepercayaan:** Tinggi (error dan perbaikan teramati langsung).

### 5.3 Pagefind

Pagefind mengindeks HTML **setelah** Astro build, bukan saat dev. Karena itu:

- `npm run dev` menampilkan fallback “search index is not available”;
- `npm run build` menjalankan `pagefind --site dist`;
- build ini menghasilkan indeks untuk 30 halaman dan 1.363 kata.

Pagefind 1.5+ menyarankan Component UI untuk integrasi baru, tetapi Default UI tetap didukung. Proyek ini memakai Default UI karena paling sedikit kode dan sudah memenuhi kebutuhan input, hasil, dan reset. Jika aksesibilitas modal/search ditingkatkan nanti, migrasi ke Component UI adalah jalur yang disarankan.

Sumber: [Pagefind, 2026] — Getting Started. https://pagefind.app/docs/

**Kepercayaan:** Tinggi.

### 5.4 Peta

Leaflet 1.9.4 dipakai dengan GeoJSON lokal (Natural Earth 110m, domain publik), bukan tile server. Hasil konversi TopoJSON → GeoJSON dan kuantisasi 2 desimal menghasilkan berkas ±166 KB yang hanya dimuat di `/literary-map`.

- Tidak ada request ke layanan geolokasi atau tile pihak ketiga.
- Atribusi “Boundaries: Natural Earth (public domain)” tampil di peta.
- Marker memakai `circleMarker` sehingga tidak bergantung pada aset ikon Leaflet yang sering rusak di bundler.
- Alternatif teks (FR-016) selalu dirender dan tetap terbaca tanpa JavaScript.

Sumber: [Leaflet, 2026] — API Reference. https://leafletjs.com/reference.html ; [Natural Earth, 2026] — Public domain data. https://www.naturalearthdata.com/about/terms-of-use/

**Kepercayaan:** Tinggi untuk implementasi; sedang untuk kecukupan akademik, karena bukti lokasi harus ditinjau tim.

### 5.5 WCAG 2.2 dan performa

Target yang paling mudah terlewat dari WCAG 2.2 adalah **target size minimum 24×24 CSS px** (SC 2.5.8) dan **focus tidak terhalang** (SC 2.4.11). Implementasi sudah menambahkan tinggi minimum pada link footer, outline fokus, skip link, dan urutan heading. Ini masih **target**, bukan klaim konformitas; audit manual + otomatis tetap harus dijalankan.

Ambang Web Vitals yang dipakai SRS (LCP ≤ 2,5 s, INP ≤ 200 ms, CLS ≤ 0,1) adalah ambang lapangan p75, bukan janji lab. Lighthouse ≥ 90 adalah target lab, bukan bukti performa pengguna nyata.

Sumber: [W3C, 2023] — WCAG 2.2. https://www.w3.org/TR/WCAG22/ ; [web.dev, 2026] — Web Vitals. https://web.dev/articles/vitals

**Kepercayaan:** Tinggi untuk definisi ambang; rendah untuk hasil, karena belum diukur.

### 5.6 Vercel Hobby

SRS sudah mencatat batasan kolaborasi repo privat di Hobby. Risiko operasionalnya: contributor tidak otomatis bisa memicu deploy dari repo privat. Rencana yang aman adalah repo privat untuk draft/NIM, lalu maintainer men-deploy checkout yang disetujui. Ini perlu diuji sebelum 16 Desember, bukan pada hari deadline.

Sumber: [Vercel, 2026] — Hobby Plan; Troubleshoot Project Collaboration. https://vercel.com/docs/plans/hobby ; https://vercel.com/docs/deployments/troubleshoot-project-collaboration

**Kepercayaan:** Sedang (tergantung perubahan terms).

---

## 6. Risiko jadwal

| Risiko | Kemungkinan | Dampak | Mitigasi |
|---|---|---|---|
| Isi final terlambat | Tinggi | Rilis gagal | Tetapkan deadline internal isi 12 Des; kode tidak lagi jadi jalur kritis |
| Sitasi berubah ke Chicago | Sedang | Revisi semua referensi | Konfirmasi dosen paling lambat 5 Des |
| Identitas/NIM belum disetujui | Sedang | Home tidak memenuhi FR-001/BR-09 | Kumpulkan persetujuan tertulis sekarang |
| Deploy Hobby gagal dari repo privat | Sedang | Tidak ada URL publik | Uji deploy 4–8 Des |
| Peta dianggap tidak memadai | Rendah–sedang | FR-014–016 gagal | Siapkan daftar lokasi + bukti; peta bukan satu-satunya elemen multimodal |

Jalur kritis proyek ini adalah **penulisan dan review**, bukan implementasi. Build sudah berjalan; menambah fitur tidak menutup risiko akademik.

---

## 7. Keputusan yang diambil di build ini

| Keputusan | Alasan | Konsekuensi |
|---|---|---|
| Astro 6.4.8 + Vite 7.3.8 | Kompatibel dengan Node 22.23.1 | Tidak memakai fitur Astro 7 |
| Lima kategori publik | Menjaga lima topik tetap terlihat | Perlu konfirmasi OD-04 |
| Filter artikel sebagai link statis `/articles/category/[id]` | Bekerja tanpa JS | Tidak ada filter instan di halaman All |
| Peta tanpa tile server | Nol biaya, nol request pihak ketiga | Tampilan kartografis sederhana, bukan peta jalan |
| Font self-hosted (Bitter, Spectral, Courier Prime) | Privasi + performa | ±10 berkas font, tanpa request Google |
| `demoMode` + noindex | Mencegah konten sintetis diindeks | Harus dimatikan sebelum rilis |
| NIM diabaikan Pagefind | BR-09 | NIM tetap tampil di Home sesuai FR-001 |
| Share native + clipboard fallback | FR-013 | Tidak ada tombol sosial pihak ketiga |

---

## 8. Checklist sebelum 18 Desember 2026

**Blokir rilis (wajib):**

- [ ] Ganti empat nama, NIM, dan bio dengan data nyata; dapatkan persetujuan BR-09.
- [ ] Ganti atau setujui 15 publikasi demo; hapus banner dengan `demoMode: false`.
- [ ] Konfirmasi OD-02, OD-03, OD-04 dengan dosen; catat tanggal dan keputusan.
- [ ] Set `SITE.url` ke URL Vercel final; deploy dan uji HTTPS + 404.
- [ ] Verifikasi lima lokasi peta dan bukti sumbernya; jangan pin lokasi yang tidak bisa dipertahankan.
- [ ] Jalankan Lighthouse mobile 3× pada Home, Articles, satu detail; simpan hasil.
- [ ] Audit keyboard + screen reader; uji 320/375/768/1024/1440 px.
- [ ] Buat PDF submisi: URL, nama/NIM, pembagian kerja; unggah HEBAT sebelum 23.59 WIB.

**Disarankan:**

- [ ] Tambah gambar sampul berhak pakai + alt + kredit, atau biarkan tanpa gambar.
- [ ] Ganti Default UI Pagefind ke Component UI jika ingin modal search yang lebih aksesibel.
- [ ] Tambah `og:image` 1200×630 jika tautan akan dibagikan.
- [ ] Simpan tag rilis untuk rollback.

---

## 9. Gap yang tidak dapat diverifikasi

- Kebenaran isi dan kualitas argumentasi 15 publikasi demo.
- Kepemilikan hak atas teks/gambar yang akan diunggah.
- Apakah lima analisis cukup memenuhi “selected coursework” menurut dosen.
- Apakah peta memenuhi syarat “academic multimodal integration” menurut dosen.
- Hasil Lighthouse, WCAG, dan browser matrix yang sebenarnya.
- URL publik dan kuota Vercel yang sebenarnya.

Tidak ada klaim pada dokumen ini yang boleh dipakai sebagai bukti bahwa requirement sudah terverifikasi di lapangan.

---

## 10. Sumber

- [Astro Docs, 2026] — Install and setup; Content Collections; Styling. https://docs.astro.build/en/install-and-setup/ ; https://docs.astro.build/en/guides/content-collections/ ; https://docs.astro.build/en/guides/styling/
- [Tailwind CSS, 2026] — Astro installation guide. https://tailwindcss.com/docs/installation/framework-guides/astro
- [Pagefind, 2026] — Getting Started; Search UI. https://pagefind.app/docs/
- [Leaflet, 2026] — API Reference. https://leafletjs.com/reference.html
- [Natural Earth, 2026] — Terms of use. https://www.naturalearthdata.com/about/terms-of-use/
- [W3C, 2023] — Web Content Accessibility Guidelines (WCAG) 2.2. https://www.w3.org/TR/WCAG22/
- [web.dev, 2026] — Web Vitals. https://web.dev/articles/vitals
- [Vercel, 2026] — Hobby Plan; Troubleshoot Project Collaboration. https://vercel.com/docs/plans/hobby ; https://vercel.com/docs/deployments/troubleshoot-project-collaboration
- [NN/g, 2026] — Menu-Design Checklist. https://www.nngroup.com/articles/menu-design/
- [MLA Style Center, 2026] — In-Text Citations: An Overview. https://style.mla.org/in-text-citations-overview/
