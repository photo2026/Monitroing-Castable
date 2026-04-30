# Panduan Deploy Lengkap: Dashboard + Google Sheets + GitHub Pages

## Daftar Isi
1. [Arsitektur Sistem](#1-arsitektur-sistem)
2. [Step 1: Setup Google Sheet](#2-step-1-setup-google-sheet)
3. [Step 2: Setup Google Apps Script](#3-step-2-setup-google-apps-script)
4. [Step 3: Build Website](#4-step-3-build-website)
5. [Step 4: Deploy ke GitHub Pages](#5-step-4-deploy-ke-github-pages)
6. [Step 5: Update Database](#6-step-5-update-database)
7. [Troubleshooting](#7-troubleshooting)

---

## 1. Arsitektur Sistem

```
┌─────────────────┐         ┌─────────────────┐         ┌─────────────────┐
│  GitHub Pages   │  HTTPS  │  Google Apps    │  HTTPS  │  Google Sheets  │
│  (Static Site)  │ ──────► │  Script (API)   │ ──────► │  (Database)     │
│                 │         │                 │         │                 │
│ • Dashboard     │         │ • doGet         │         │ • Sheet Header  │
│ • Form Input    │         │ • doPost        │         │ • Sheet KPIs    │
│ • Sidebar Menu  │         │ • CRUD Handler  │         │ • Sheet Areas   │
└─────────────────┘         └─────────────────┘         └─────────────────┘
```

**Biaya: $0 (100% Gratis)**

---

## 2. Step 1: Setup Google Sheet

### 2a. Buat Spreadsheet Baru
1. Buka [sheets.new](https://sheets.new) di browser
2. Beri nama file: **"Castable Dashboard DB"**

### 2b. Tambahkan 3 Sheet Tab
Klik tombol `+` di bagian bawah untuk menambah sheet. Rename menjadi:
1. **Header**
2. **KPIs**  
3. **Areas**

### 2c. Isi Sheet "Header"
```
Baris 1 (Header): period | shift | shiftTime | projectStatus | projectStatusLabel
Baris 2 (Data):   28 April 2026 | Pagi | 08:00 - 16:00 | green | ON TRACK
```

| Kolom | A | B | C | D | E |
|-------|---|---|---|---|---|
| **1** | period | shift | shiftTime | projectStatus | projectStatusLabel |
| **2** | 28 April 2026 | Pagi | 08:00 - 16:00 | green | ON TRACK |

### 2d. Isi Sheet "KPIs"
```
Baris 1: id | title | value | subtitle | status | icon | change
```

| A | B | C | D | E | F | G |
|---|---|---|---|---|---|---|
| id | title | value | subtitle | status | icon | change |
| kpi-1 | Overall Progress | 67.2% | Plan: 65.5% \| Actual: 67.2% | green | progress | +1.7% |
| kpi-2 | Total Tonnage | 450 / 680 | Ton Terpasang dari Target | green | weight | |
| kpi-3 | Safety Incident | 0 | Zero Accident - 15 Hari | green | safety | |
| kpi-4 | Manpower | 124 | Pekerja \| Fit for Duty: 100% | green | users | |

### 2e. Isi Sheet "Areas"
```
Baris 1: id | name | target | installed | percentage | status | statusLabel | description
```

| A | B | C | D | E | F | G | H |
|---|---|---|---|---|---|---|---|
| id | name | target | installed | percentage | status | statusLabel | description |
| area-1 | Preheater (Cyclone & Calciner) | 250 | 180 | 72 | green | Aman | Casting di Cyclone 4 |
| area-2 | Tertiary Air Duct (TAD) | 120 | 100 | 83 | green | Aman | Proses curing segmen tengah |
| area-3 | Kiln Hood & Nose Ring | 80 | 45 | 56 | yellow | Waspada | Pemasangan anchor dan bekisting |
| area-4 | Clinker Cooler | 230 | 125 | 54 | red | Kritis | Menunggu suplai material SiC |

> **Catatan**: Sheet names harus persis **Header**, **KPIs**, **Areas** (huruf besar/kecil sama)

---

## 3. Step 2: Setup Google Apps Script

### 3a. Buka Apps Script
1. Di Google Sheet, klik menu **Extensions** > **Apps Script**
2. Jendela Apps Script akan terbuka di tab baru

### 3b. Paste Kode
1. Hapus semua kode default (function myFunction())
2. Copy-paste seluruh kode dari file `google-apps-script/Code.gs` di project ini
3. Klik **Save** (icon disk) atau Ctrl+S

### 3c. Deploy sebagai Web App
1. Klik tombol **Deploy** (kanan atas)
2. Pilih **New deployment**
3. Di dialog yang muncul:
   - Klik icon gear ⚙️ > pilih **Web app**
   - **Description**: `Castable Dashboard API`
   - **Execute as**: Me
   - **Who has access**: Anyone
4. Klik **Deploy**
5. Akan muncul dialog Authorization — klik **Authorize**
6. Pilih akun Google kamu
7. Klik **Advanced** > **Go to [project name] (unsafe)**
8. Klik **Allow** untuk memberikan permission
9. Setelah berhasil, dialog Deploy akan menampilkan **Web App URL**

### 3d. Copy URL Web App
```
Contoh URL:
https://script.google.com/macros/s/AKfycbzXXXXXXXX/exec
```

> **PENTING**: Simpan URL ini baik-baik. URL ini adalah "alamat database" kamu.

---

## 4. Step 3: Build Website

### 4a. Persiapan File Project
Project sudah di-build. File production ada di folder `dist/`.

Namun jika ingin rebuild dengan URL database kamu:

```bash
# 1. Masuk ke folder project
cd castable-dashboard

# 2. Buat file .env dari template
cp .env.example .env

# 3. Edit .env dengan text editor (VS Code, Notepad, dll)
# Isi:
# VITE_GAS_URL=https://script.google.com/macros/s/AKfycbzXXXXXXXX/exec

# 4. Install dependencies (jika belum)
npm install

# 5. Build
npm run build
```

Setelah build selesai, folder `dist/` akan berisi:
```
dist/
├── index.html          ← Entry point
├── assets/
│   ├── index-[hash].js
│   └── index-[hash].css
└── (static assets)
```

---

## 5. Step 4: Deploy ke GitHub Pages

### Opsi A: Upload via GitHub Web (Paling Mudah)

**Step 4a.1 — Buat Repository**
1. Buka [github.com/new](https://github.com/new)
2. Isi **Repository name**: `castable-dashboard`
3. Pilih **Public**
4. Klik **Create repository**

**Step 4a.2 — Upload File**
1. Di halaman repository baru, klik **uploading an existing file**
2. Klik **Choose your files**
3. Pilih SEMUA file dari folder `dist/`:
   - `index.html`
   - Folder `assets/`
4. Klik **Commit changes**

**Step 4a.3 — Aktifkan GitHub Pages**
1. Di repository, klik tab **Settings** (paling kanan)
2. Di sidebar kiri, klik **Pages**
3. Di bagian **Build and deployment**:
   - Source: **Deploy from a branch**
   - Branch: pilih **main** atau **master**
   - Folder: **/(root)**
4. Klik **Save**

**Step 4a.4 — Akses Website**
- Tunggu 1-2 menit
- Refresh halaman Settings > Pages
- URL akan muncul: `https://USERNAME.github.io/castable-dashboard`
- Klik URL tersebut untuk membuka dashboard

### Opsi B: Git Command Line

```bash
# Masuk ke folder dist
cd dist

# Inisialisasi git
git init

# Tambah semua file
git add .

# Commit
git commit -m "Initial dashboard deploy"

# Hubungkan ke GitHub (ganti USERNAME)
git remote add origin https://github.com/USERNAME/castable-dashboard.git

# Push
git branch -M main
git push -u origin main
```

Kemudian aktifkan GitHub Pages via Settings > Pages (lihat Step 4a.3 di atas).

---

## 6. Step 5: Update Database via Form

Setelah website live:

1. Buka website di browser
2. Klik menu **"Form KPI"** di sidebar
3. Isi form, klik **"Simpan ke Database"**
4. Data otomatis masuk ke Google Sheet tab "KPIs"
5. Buka Google Sheet untuk memverifikasi data masuk
6. Kembali ke menu **"Dashboard"** untuk melihat data baru

---

## 7. Troubleshooting

### Error: "Database Belum Terhubung"
- Pastikan `VITE_GAS_URL` sudah diisi di `.env`
- Pastikan URL berakhiran `/exec`
- Coba buka URL Web App langsung di browser untuk test

### Error: CORS / Access-Control-Allow-Origin
- Di Apps Script, pastikan deploy dengan "Who has access: Anyone"
- Jika masih error, tambahkan function `doOptions` di Apps Script
- Atau gunakan proxy/browser extension sementara untuk development

### Data Tidak Muncul di Dashboard
- Buka browser DevTools (F12) > Console
- Cek error message
- Pastikan sheet names persis: Header, KPIs, Areas
- Pastikan baris header (row 1) ada di setiap sheet

### Routing Tidak Berfungsi
- Project ini menggunakan **HashRouter** (`/#/path`)
- Jangan gunakan BrowserRouter untuk GitHub Pages
- URL akan terlihat seperti: `https://user.github.io/repo/#/form-kpi`

### URL Web App Berubah Setelah Deploy Ulang
- Setiap deploy ulang Apps Script menghasilkan URL baru
- Update file `.env` dengan URL baru
- Rebuild dan re-deploy ke GitHub

### Sheet Header/KPIs/Areas Tidak Ditemukan
- Nama sheet harus PERSIS: Header, KPIs, Areas
- Periksa typo atau spasi ekstra
- Pastikan sheet sudah dibuat sebelum deploy Apps Script

---

## Struktur File Project (Untuk Referensi)

```
castable-dashboard/
├── dist/                       ← Folder deploy ke GitHub Pages
│   ├── index.html
│   └── assets/
├── src/
│   ├── components/
│   │   ├── Layout.tsx          ← Layout wrapper dengan sidebar
│   │   └── Sidebar.tsx         ← Sidebar navigation menu
│   ├── pages/
│   │   ├── DashboardPage.tsx   ← Dashboard view (fetch dari GSheet)
│   │   ├── KPIFormPage.tsx     ← Form input KPI
│   │   ├── AreaFormPage.tsx    ← Form input Area
│   │   ├── HeaderFormPage.tsx  ← Form edit header
│   │   └── SetupPage.tsx       ← Panduan setup
│   ├── hooks/
│   │   └── useGoogleSheets.ts  ← Hook API Google Sheets
│   ├── types/
│   │   └── dashboard.ts        ← TypeScript interfaces
│   ├── App.tsx                 ← Router setup
│   └── main.tsx                ← Entry point
├── google-apps-script/
│   └── Code.gs                 ← Kode Apps Script (copy ke GAS)
├── .env.example                ← Template environment variables
├── vite.config.ts              ← Vite config (base: './')
├── README.md
└── DEPLOY.md                   ← File ini
```

---

## Tips Produksi

1. **Jangan commit file .env ke GitHub** — URL Web App adalah secret
2. **Backup Google Sheet secara berkala** — Export sebagai .xlsx atau .csv
3. **Gunakan akun Google khusus** — Jangan gunakan akun personal untuk proyek kantor
4. **Test API terlebih dahulu** — Buka URL Web App di browser untuk memastikan bekerja
5. **Monitor quota** — Google Apps Script free tier: 20,000 request/hari

---

**Selamat! Dashboard kamu sekarang live dengan database Google Sheets gratis.**
