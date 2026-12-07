# Portal Resmi & CMS — Yayasan Griya Mahir Al-Qur'an (YGMQ)

Website portal informasi publik dan Content Management System (CMS) terpadu untuk **Yayasan Griya Mahir Al-Qur'an (YGMQ)**, Cileungsi, Kabupaten Bogor.

Portal ini menampilkan profil lembaga, 6 unit pendidikan & khidmah (PAUDQu, SDQu, RTQ, MTQ, KLINIKQu, Lembaga Wakaf & GMQ Travel), kabar/agenda santri, program wakaf, serta formulir Pendaftaran Santri Baru (PSB) dan konsultasi yang terhubung dengan WhatsApp.

---

## Tech Stack

| Kategori | Teknologi | Versi / Keterangan |
| :--- | :--- | :--- |
| **Frontend Framework** | React | `^19.2.8` |
| **Language** | TypeScript | `~6.0.2` |
| **Build Tool & Dev Server** | Vite | `^6.2.0` (`@vitejs/plugin-react`) |
| **Routing** | React Router DOM | `^7.18.4` |
| **Icons** | Lucide React | `^1.48.0` |
| **Backend / BaaS (Opsional)** | Supabase (`@supabase/supabase-js`) & Firebase (`firebase`) | `^2.117.1` / `^13.1.0` |
| **Local Data Fallback** | Browser `localStorage` Adapter | Aktif otomatis (*Mock Mode*) jika Supabase belum dikonfigurasi |
| **Hosting & Emulator** | Cloudflare Pages (`wrangler`) & Firebase Hosting | `wrangler ^3.114.17` |
| **Linter** | Oxlint | `^1.81.0` |

---

## Mode Data (Dual-Mode)

Aplikasi menggunakan *data adapter* pada `src/lib/adapter.ts`:
1. **Local Mock Mode (Default):** Jika variabel `VITE_SUPABASE_URL` dan `VITE_SUPABASE_ANON_KEY` belum diisi, seluruh fitur publik dan CMS Admin berjalan penuh menggunakan data awal (`src/data/mockData.ts`) yang tersimpan di `localStorage` browser.
2. **Live Supabase Mode:** Isi variabel environment Supabase di `.env.local` untuk menghubungkan portal ke PostgreSQL, Auth, dan Storage Supabase.

---

## Halaman & Fitur Utama

### Halaman Publik
- `/` — Beranda (Hero, statistik yayasan, hadits, unit unggulan, kabar terbaru, form PSB cepat)
- `/tentang` — Profil YGMQ, Visi & Misi, susunan pengurus & pimpinan unit, data legalitas resmi, serta transformasi digital (`GMQ Super App`)
- `/layanan` — Katalog 6 unit pendidikan & khidmah lengkap dengan filter kategori, pencarian, brosur detail, dan galeri foto kegiatan
- `/wakaf` — Katalog program Lembaga Wakaf GMQ, progres penghimpunan, rekening BSI (`7149283751`), dan konfirmasi wakaf via WhatsApp
- `/berita` & `/berita/:slug` — Berita, agenda PSB, dan wawasan Qur'ani
- `/kontak` — Alamat sekretariat, jam layanan, formulir konsultasi/pendaftaran, dan informasi rekening donasi

### CMS Backoffice (`/admin`)
- Mendukung **1-Click Demo Login** (`Superadmin` & `Editor`) pada mode lokal.
- Tab pengelolaan: **Dashboard KPI**, **Berita/Artikel**, **Unit Pendidikan**, **Program Wakaf**, **Pendaftaran & Inquiry** (dengan *WhatsApp Direct*), dan **Pengaturan Situs**.

---

## Cara Menjalankan di Lokal (How to Run Locally)

### 1. Prasyarat
- **Node.js** (disarankan v20 LTS atau lebih baru) dan **npm**.

### 2. Instalasi Dependencies
Masuk ke direktori proyek dan instal seluruh paket:

```bash
cd gmq-new-portal
npm install
```

### 3. Konfigurasi Environment (Opsional)
Proyek dapat langsung dijalankan tanpa konfigurasi tambahan (*Local Mock Mode*). Jika ingin menghubungkan ke Firebase atau Supabase, salin `.env.example` menjadi `.env.local` lalu sesuaikan nilainya:

```bash
cp .env.example .env.local
```

Untuk mengaktifkan mode Supabase, tambahkan variabel berikut ke `.env.local`:
```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

### 4. Menjalankan Development Server
```bash
npm run dev
```
Aplikasi akan berjalan dengan *Hot Module Replacement (HMR)* di `http://localhost:5173`.

### 5. Build & Preview Produksi di Lokal
- **Build TypeScript + Vite:**
  ```bash
  npm run build
  ```
- **Preview hasil build (`dist/`) dengan Vite:**
  ```bash
  npm run preview
  ```
- **Preview dengan emulator Cloudflare Pages (Wrangler):**
  ```bash
  npm run preview:cf
  ```

### 6. Daftar Script `package.json`
| Perintah | Fungsi |
| :--- | :--- |
| `npm run dev` | Menjalankan dev server Vite lokal |
| `npm run build` | Type-check (`tsc -b`) dan build produksi ke folder `dist/` |
| `npm run preview` | Menjalankan preview lokal dari hasil build `dist/` |
| `npm run preview:cf` | Build proyek lalu jalankan emulator Cloudflare Pages (`wrangler pages dev dist`) |
| `npm run deploy:cf` | Build proyek lalu deploy ke Cloudflare Pages (`wrangler pages deploy dist`) |
| `npm run lint` | Menjalankan linter `oxlint` |
