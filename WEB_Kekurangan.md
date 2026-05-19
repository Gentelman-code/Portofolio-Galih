# Kekurangan Web (Analisis Berdasarkan Kode yang Ditemukan)

Dokumen ini merangkum kekurangan/risiko pada web portfolio “Galih Adam” berdasarkan pembacaan file-filenya: `src/App.tsx`, `src/components/*`, `src/pages/*`, `src/hooks/*`, serta data `src/data/*` dan `index.html`.

---

## 1) Aksesibilitas (A11y) & Semantic HTML

### 1.1. Kursor kustom bisa mengganggu usability & aksesibilitas
- `CustomCursor.tsx` mengubah tampilan cursor berdasarkan elemen yang di-hover (anchor/button/input/textarea/select/img).
- Walau sudah ada guard `prefersReduced` dan device touch/small screens, tetap ada potensi:
  - Visual cursor “mix-blend-difference” dapat membuat kontras berubah dan sulit dibaca oleh sebagian user.
  - Logika hover menggunakan `document.addEventListener('mouseover', ...)` sehingga event bisa terasa “berlebihan” dan membuat UI tidak stabil pada beberapa browser/iframe.

### 1.2. Modal preview di Works tidak memiliki fokus management
- `Works.tsx` punya `ProjectModal` namun:
  - Tidak ada perangkap fokus (focus trap).
  - Tidak ada pengembalian fokus ke elemen pemicu saat modal ditutup.
  - Penutupan hanya via overlay click / tombol X, tanpa handler `Escape`.
- Dampaknya untuk user keyboard: navigasi masuk/keluar modal bisa membingungkan.

### 1.3. Beberapa gambar memiliki alt yang kosong atau tidak informatif
- `About.tsx` pada bagian philosophy:
  - `<img src="/assets/logo-gal.png" alt="" ... />`
- Alt kosong boleh untuk decorative image, tapi di sini konteksnya bukan jelas (apakah dekoratif semata atau identitas).
- Selain itu, pastikan semua `<img>` yang bersifat informatif punya alt yang benar.

### 1.4. Iframe Google Maps perlu perhatian terhadap A11y
- `Contact.tsx` menggunakan `<iframe ... title="Map showing ...">` dan `aria-label`.
- Duplikasi atribut (title dan aria-label) tidak selalu salah, tapi bisa jadi redundan.
- Lebih penting: pastikan fallback text/alternative tetap tersedia untuk user yang menonaktifkan iframe.

### 1.5. Navigasi menggunakan GSAP + onKeyDown pada `<nav>` yang tidak menjamin terbaca
- `Navigation.tsx` memasang `onKeyDown` di elemen `<nav>` dan kondisi Escape menutup menu mobile.
- Namun keydown Escape kemungkinan tidak selalu diterima jika fokus tidak berada di nav.
- Standar lebih aman: pasang listener global saat modal mobile terbuka.

---

## 2) SEO & Metadata

### 2.1. Canonical URL bisa tidak konsisten untuk query/parameter
- `SEOHelmet.tsx` membentuk canonical:
  - `fullUrl = siteUrl + path`
- `path` yang dipakai di beberapa tempat hanya path statis (mis. `/contact`).
- Namun di `Footer.tsx` ada link privacy policy: `/contact?privacy=true`.
  - Halaman yang sama render komponen, tapi canonical di `ContactPage` tetap `path="/contact"`.
  - Itu sebenarnya masih oke, tapi tidak ada meta yang mengubah canonical ketika query hadir. Bisa memicu kebingungan SEO jika search engine mengindeks variasi query.

### 2.2. `og:image` statis (logo) bukan representasi halaman
- `SEOHelmet` selalu memakai `og:image` = `${siteUrl}/assets/logo-gal.png`.
- Untuk halaman seperti Works/WorksDetail/Category, gambar representatif seharusnya berbeda (misalnya cover project/category).

### 2.3. Tidak ada meta tambahan yang biasanya penting
- `SEOHelmet` belum memuat:
  - `meta name="robots"`
  - `meta property="og:site_name"`
  - `twitter:image`
  - `structured data` (Schema.org)
- Dampak: sharing dan rich results kurang maksimal.

### 2.4. WorksDetail path parameter: SEO tidak optimal untuk “kategori yang valid”
- `WorksDetail.tsx` menggunakan `path={`/works/${category}`}` tanpa normalisasi.
- Jika `category` invalid, canonical bisa menjadi `/works/undefined` (bergantung flow `category` optional).
- UI menangani “not found”, tapi Helmet tetap bergantung pada `category`.

---

## 3) Routing & Konsistensi Konten

### 3.1. Ketidaksesuaian link Works kategori antara Footer dan data route
- Di `Footer.tsx`, `workCategories` menggunakan:
  - `/works/branding`, `/works/packaging`, `/works/editorial`, `/works/digital`, `/works/illustration`, `/works/typography`
- Namun di `works.ts`, `categories.id` memang sesuai (bagus).
- Namun `WorksPreviewSection` (Home) membuat preview kategori dengan `to={`/works/${cat.id}`}` juga benar.
- Kekurangan yang tersisa: tidak ada route “/works/branding-1” dsb, tetapi UI modal di `Works.tsx` menggunakan `onClick` untuk project. Tidak ada URL/permalink project detail.
  - Dampaknya: tidak ada deep-link untuk project tertentu (shareable link).

### 3.2. Works project modal tidak dipasangkan dengan route/URL
- `ProjectModal` hanya state lokal `selectedProject`.
- Dampak:
  - Refresh halaman saat modal terbuka: modal hilang.
  - Back/forward browser tidak sesuai ekspektasi (tidak ada sejarah navigasi modal).

---

## 4) Privacy / Keamanan

### 4.1. Integrasi EmailJS berpotensi mengekspos informasi konfigurasi
- Di `Contact.tsx`:
  - `EMAILJS_PUBLIC_KEY`, `EMAILJS_SERVICE_ID`, `EMAILJS_TEMPLATE_ID` ditanam langsung dalam source code.
- Ini normal untuk public key, tapi:
  - Pastikan tidak ada secret di sini.
  - Pastikan rate limiting/abuse protection di sisi EmailJS.

### 4.2. Form error handling kurang robust
- Saat error, hanya:
  - `console.error(...)`
  - `alert('Failed to send message...')`
- Kekurangan:
  - Tidak ada UI error state terstruktur.
  - Tidak ada retry strategy.
  - Tidak ada penanganan network timeout, atau pemetaan error dari EmailJS.

---

## 5) Reliabilitas & Potensi Bug (Logic/React Hooks)

### 5.1. Dependency array tidak lengkap pada hook GSAP (risiko stale config)
Ada pola yang sama:
- `useScrollReveal.ts`: `useEffect` hanya bergantung `prefersReduced`, padahal `options` bisa berubah:
  - `childSelector`, `y`, `x`, `opacity`, `duration`, `stagger`, `delay`, `start`
- `useSplitText.ts`: hanya depend `prefersReduced`, tapi `options` (type/stagger/duration/y/start/delay/triggerOnScroll) tidak ada di dependency.
- `useImageReveal.ts`: hanya depend `prefersReduced`.
- `useParallax.ts`: depend `[prefersReduced, rate]` (ini lebih baik).

Dampak:
- Jika prop options berubah (misalnya komponen re-render dengan nilai baru), animasi bisa tetap memakai parameter lama.
- Ini terutama relevan untuk komponen yang mungkin menerima props dari parent (di code saat ini kebanyakan hardcoded, tapi tetap adalah debt teknis).

### 5.2. `CustomCursor` logic device detection memakai `window.innerWidth < 1024` (coupling ke breakpoint)
- Perubahan konfigurasi Tailwind breakpoint akan membuat logika “touch/small screen” tidak akurat.
- Lebih baik membaca media query sesuai CSS breakpoint atau gunakan matchMedia terpisah.

### 5.3. Scroll/animasi bisa menambah beban pada route change
- `ScrollTrigger` & GSAP context dipakai, dan ada cleanup `ctx.revert()` untuk beberapa hook.
- Namun beberapa tempat membuat instance/trigger tanpa memastikan kill manual untuk semua kasus (tergantung hook).
- Contoh:
  - `Awards.tsx` menggunakan `ScrollTrigger.create` dan `trigger.kill()` di return (bagus).
  - Tapi hook lain bergantung ctx revert; ini ok selama gsap context mencakup seluruh target & triggers.

---

## 6) Performa (Performance) & Cost Animations

### 6.1. GSAP + SplitText dapat mahal untuk DOM & reflow
- `useSplitText.ts` menggunakan `SplitText` yang memodifikasi DOM:
  - Membungkus teks per-char/per-word.
- Dilakukan pada banyak section:
  - Home hero (h1, p, dsb)
  - SectionHeading di banyak halaman
  - Contact hero
  - Works/WorksDetail title
- Dampak:
  - DOM bertambah besar
  - biaya layout/paint meningkat
  - risiko performa drop pada HP low-end.

### 6.2. Banyak animasi “per elemen” (stagger/reveal) secara bersamaan
- `useScrollReveal` memanggil `gsap.from(targets, ...)` pada sekumpulan child.
- Pada halaman dengan banyak kartu (Works categories/projects, timeline, lists), bisa jadi trigger banyak sekaligus.
- Tidak ada throttling global selain `prefersReduced`.

### 6.3. Marquee menggandakan children 3x
- `Marquee.tsx` melakukan:
  - render children 3 kali (untuk kontinuitas animasi).
- Itu normal, tapi:
  - jika children panjang/berat, cost bertambah.
- Pada Skills marquee diisi semua skill ganda (`topSkills = [...allSkills, ...allSkills]`) sehingga bisa makin besar.

### 6.4. CustomCursor memicu continuous animation frame
- `requestAnimationFrame` berjalan terus selama cursor aktif.
- Ini bisa menambah beban walau pointer-events-none.
- Pastikan di perangkat yang kompatibel saja (sudah ada guard), tapi masih cost.

---

## 7) UX Content & Konsistensi Bahasa

### 7.1. Konten sebagian besar bahasa Inggris
- Website overall English:
  - Home, About, Works, Skills, Experience, Awards, Contact.
- Namun profil/penjelasan lokasi dan tone Indonesia (Yogyakarta) masih ada.
- Kekurangan: tidak ada i18n (bahasa ganda) atau konsistensi target audiens.

### 7.2. “Privacy Policy” sebagai accordion berbasis query string
- `Contact.tsx`:
  - privacy policy dibuka jika `?privacy=true`.
- Dampak:
  - Tidak ada halaman route resmi terpisah `/privacy-policy`.
  - Share link privacy policy via query bisa mengindeks/di-canonical-kan tidak konsisten.
  - Untuk pengguna yang menonaktifkan JavaScript, tidak ada mekanisme yang memastikan konten privacy tampil.

### 7.3. Data contact dipakai berbeda dari contactInfo (potensi dead code)
- Ada `src/data/contact.ts` yang mendefinisikan `contactInfo` dan `socialLinks`.
- Namun `Contact.tsx` tidak mengimpor `contactInfo` / `socialLinks` dari data tersebut (malah hardcoded).
- Dampak:
  - inkonsistensi sumber data
  - sulit maintenance (kalau ganti email/phone harus update di banyak tempat).

---

## 8) UI/Style & Technical Debt

### 8.1. Tailwind shadcn components ada tapi tidak terlihat digunakan
- `info.md` menyebut komponen shadcn 40+ tersedia.
- Di kode yang dibaca, komponen UI shadcn tidak banyak digunakan (UI terlihat memakai className custom/utility).
- Dampak:
  - proyek bisa terlihat “overbuilt” atau ada sisa template.
  - ukuran bundle bisa lebih besar jika import tidak tree-shaking (umumnya ok di TS, tapi tetap ada overhead struktur).

### 8.2. Tidak ada pengecekan invalid project/category saat animasi
- WorksDetail: kalau `catData` null, return not found (bagus).
- Tapi Hook seperti `useSplitText/useScrollReveal` dipanggil sebelum guard? (di WorksDetail, guard dilakukan setelah hook definitions; ini tetap aman secara React, tapi secara konsep bisa menyebabkan overhead saat route invalid).
- Kecil, tapi bisa dioptimasi.

---

## 9) Hal-hal Spesifik yang Terlihat dari Kode

1. `Footer.tsx`
   - Menggunakan `/contact?privacy=true` sebagai “Privacy Policy” link.
   - Tidak ada route privacy policy terpisah.
2. `Contact.tsx`
   - `console.error` + `alert` (blocking UI).
   - `textarea` tidak ada `maxLength`/counter.
   - `validate()` tidak memvalidasi `subject` (optional) — ini ok, tapi tidak ada batasan panjang message.
3. `useScrollReveal.ts`
   - Dependency array hanya `[prefersReduced]`, options tidak ikut dependency → stale config risk.
4. `useSplitText.ts`
   - Dependency array hanya `[prefersReduced]`, options tidak ikut dependency → stale config risk.
5. `About.tsx`
   - Ada `<img alt="" ... />` yang mungkin perlu dipastikan apakah decorative atau informatif.

---

# Ringkasan Prioritas Perbaikan (Quick Wins)

## Prioritas Tinggi
- Perbaiki dependency array hook GSAP (`useScrollReveal`, `useSplitText`) agar parameter `options` tidak stale.
- Tambahkan aksesibilitas modal Works:
  - fokus trap, tombol Escape, restore focus.
- Kurangi overhead SplitText untuk halaman berat (cache/limit jumlah elemen yang di-split, atau gunakan lebih sedikit animasi pada device tertentu).
- Refactor data contact agar tidak hardcode (pakai `src/data/contact.ts`).

## Prioritas Menengah
- Tambahkan SEO enhancements:
  - og:image/tw image per halaman
  - meta robots / og:site_name
  - pertimbangkan canonical handling untuk query privacy.
- Buat route privacy policy yang terpisah dari query.

## Prioritas Rendah
- Pastikan alt image kosong benar-benar decorative.
- Pertimbangkan penguatan event listeners yang lebih “global-safe” untuk keyboard (Escape on mobile menu).
