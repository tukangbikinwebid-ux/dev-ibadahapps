Proyek: Website Ibadah
Dokumen ini merupakan panduan pengembangan frontend website dengan pendekatan "UI First". Fokus utamanya adalah membangun komponen visual yang efektif untuk memamerkan setiap fitur dari aplikasi mobile yang akan datang.

Stack Teknologi:

Framework: Astro.js

Styling: Tailwind CSS

Tahap 1: Inisialisasi & Pengaturan Proyek
Langkah ini tetap sama, sebagai fondasi yang solid.

[x] Inisialisasi Proyek Astro dengan Tailwind CSS.

Prompt untuk Cursor:

Generate the terminal command to create a new Astro project named 'media-islami-web' and integrate Tailwind CSS during the setup process.
[x] Buat struktur folder yang scalable. Termasuk src/components, src/layouts, src/pages, src/data (untuk mock data), dan src/i18n.

Prompt untuk Cursor:

Suggest a scalable folder structure for an Astro project that will support multiple languages. Show me where to place pages, layouts, components, and i18n configuration files.
[x] Inisialisasi Git repository dan buat initial commit.

Tahap 2: Pengembangan Frontend (UI Showcase)
Fase ini dibagi menjadi pembangunan kerangka (layout, halaman inti) dan pembuatan komponen spesifik untuk setiap fitur.

2.1. Layout & Komponen Global
[x] Buat Layout Utama (MainLayout.astro). Ini akan menjadi cangkang untuk semua halaman, berisi Header dan Footer.

[x] Buat Komponen Header & Footer. Navigasi yang jelas dan informasi kontak adalah kunci.

[x] Siapkan Struktur Multi-Bahasa (i18n). Buat file id.json dan en.json untuk menampung semua teks.

Prompt untuk Cursor:

Show me the best practice for setting up the 'astro-i18n' library. Provide an example of JSON translation files and how to use the translation function `t()` inside an Astro component.

2.2. Halaman Inti (Kerangka Website)
[x] Halaman Home: Akan menjadi halaman utama yang menampilkan ringkasan fitur paling menarik.

[x] Halaman Features: Halaman khusus yang akan menjelaskan setiap fitur secara lebih mendalam menggunakan komponen-komponen yang akan kita buat di tahap selanjutnya.

[x] Halaman Blog, About Us, Donate, Contact Us: Halaman pendukung lainnya.

2.3. Implementasi Komponen Showcase Fitur
Ini adalah bagian terpenting. Kita akan membuat komponen-komponen yang bisa digunakan di Halaman Home dan Halaman Features untuk "memamerkan" fungsionalitas aplikasi.

[ ] Fitur: Prayer Time + Adzan & Qibla

Representasi: Sebuah komponen visual yang menampilkan jadwal sholat hari ini (dengan data statis) untuk lokasi contoh (misal: Jakarta) dan sebuah visual kompas Qibla.

Prompt untuk Cursor:

Create a responsive Astro component named 'PrayerTimeCard.astro' using Tailwind CSS. It should visually showcase prayer times and Qibla.
1. On the left side, display a list of prayer times (Subuh, Dzuhur, Ashar, Maghrib, Isya) with static times.
2. On the right side, display a simple, static graphic of a compass pointing towards a Kaaba icon.
This is for visual marketing only.
[ ] Fitur: Qur’an + Terjemahan & Audio

Representasi: Komponen yang mensimulasikan tampilan Quran reader di aplikasi, lengkap dengan contoh ayat, terjemahan, dan kontrol audio.

Prompt untuk Cursor:

Create a responsive Astro component named 'QuranFeatureCard.astro' using Tailwind CSS. It should look like a Quran reader UI. Include:
1. A top bar with a static surah name, e.g., "QS. Al-Fatihah: 1-7".
2. A section for a sample Arabic verse (use placeholder text).
3. A section below it for its Indonesian translation (placeholder text).
4. A bottom player bar with a play icon, the text 'Mishary Alafasy', and a bookmark icon.
[ ] Fitur: Hadith of the Day & Doa

Representasi: Sebuah card yang simpel dan elegan, menampilkan satu hadits atau doa harian sebagai contoh.

Prompt untuk Cursor:

Create a simple and elegant card component in Astro and Tailwind CSS called 'DailyContentCard.astro'. It should have:
1. A title, passed as a prop (e.g., "Hadith of the Day").
2. A section for the quote/text content.
3. A source/reference at the bottom (e.g., "HR. Bukhari").
Make the design clean and easily readable.
[ ] Fitur: Asmaul Husna

Representasi: Grid visual yang menampilkan beberapa contoh Asmaul Husna dengan kaligrafi dan artinya.

Prompt untuk Cursor:

Create a visual component 'AsmaulHusnaGrid.astro' using a Tailwind CSS grid. It should display a 3x2 grid of cards. Each card should contain:
1. A placeholder for Arabic calligraphy (e.g., "الرحمن").
2. The transliteration below it (e.g., "Ar-Rahman").
3. The meaning in Indonesian below that (e.g., "Yang Maha Pengasih").
[ ] Fitur: Kajian (Audio), Halal, & Masjid

Representasi: Sebuah komponen tunggal dengan sistem tabs untuk memamerkan ketiga fitur berbasis lokasi/konten ini.

Prompt untuk Cursor:

Create a tabbed component 'UtilityFeature.astro' in Astro with Tailwind CSS. It needs three tabs: 'Kajian', 'Resto Halal', 'Masjid Terdekat'.
- The 'Kajian' tab should show a static list of audio titles with speaker names.
- The 'Resto Halal' and 'Masjid Terdekat' tabs should show a static list of names and addresses.
This is to showcase the app's discovery features.
[ ] Fitur: Prayer Tracker & Artikel

Prayer Tracker: Akan dideskripsikan di Halaman Fitur dengan teks dan mockup image (gambar desain).

Artikel: Fungsionalitas ini akan terimplementasi langsung di Halaman Blog.

Tahap 3: Koordinasi Konten & Aset
[ ] Minta Teks Deskriptif: Dapatkan tulisan marketing dari Teh Fayka untuk setiap fitur yang menjelaskan keunggulan dan manfaatnya.

[ ] Kumpulkan Mockup Images: Siapkan beberapa gambar/screenshot UI aplikasi (bisa dari desain Figma) untuk memperkuat visual di website.

[ ] Siapkan Konten Statis: Kumpulkan contoh-contoh data untuk diisikan ke komponen (contoh hadits, doa, nama kajian, dll).

Tahap 4: Riset API & Integrasi (Tahap Selanjutnya)
[ ] Setelah UI website selesai, tahap ini akan fokus pada perencanaan untuk menghubungkan fitur seperti Blog/Artikel ke CMS atau API. Fitur lain di website akan tetap statis karena fungsi utamanya ada di aplikasi mobile.