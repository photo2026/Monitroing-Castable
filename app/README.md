# Executive Dashboard - Castable Installation Project

Dashboard manajemen proyek instalasi castable dengan sidebar navigation, form input, dan Google Sheets sebagai database.

## Fitur

- **Sidebar Navigation** — Menu navigasi dengan 5 halaman: Dashboard, Form KPI, Form Area, Form Header, Setup Database
- **Google Sheets Database** — Database gratis menggunakan Google Sheets + Google Apps Script
- **Form Input** — Form terpisah untuk menambah data KPI, Area, dan Header
- **Dashboard View** — Menampilkan data real-time dari Google Sheets dengan status berwarna
- **Responsive Design** — Layout adaptif untuk desktop dan mobile

## Tech Stack

- React + TypeScript + Vite
- Tailwind CSS + shadcn/ui
- React Router (HashRouter untuk GitHub Pages)
- Google Apps Script REST API
- Framer Motion animations

## Struktur Halaman

| Halaman | Path | Deskripsi |
|---------|------|-----------|
| Dashboard | `#/` | Menampilkan KPI cards dan Area progress table |
| Form KPI | `#/form-kpi` | Form tambah data KPI baru |
| Form Area | `#/form-area` | Form tambah data Area baru |
| Form Header | `#/form-header` | Form edit header dan status proyek |
| Setup | `#/setup` | Panduan setup Google Sheets + Apps Script |

## Quick Start (Local Development)

```bash
# Install dependencies
npm install

# Copy env template
cp .env.example .env
# Edit .env, isi VITE_GAS_URL dengan URL Web App Google Apps Script

# Run dev server
npm run dev

# Build untuk production
npm run build
```

## Deploy ke GitHub Pages

### 1. Setup Google Sheets Database

#### 1a. Buat Google Sheet
1. Buka [Google Sheets](https://sheets.new) dan buat spreadsheet baru
2. Tambahkan 3 sheet/tab dengan nama: **Header**, **KPIs**, **Areas**
3. Isi data awal sesuai template di bawah

#### 1b. Sheet "Header"
| period | shift | shiftTime | projectStatus | projectStatusLabel |
|--------|-------|-----------|---------------|-------------------|
| 28 April 2026 | Pagi | 08:00 - 16:00 | green | ON TRACK |

#### 1c. Sheet "KPIs"
| id | title | value | subtitle | status | icon | change |
|----|-------|-------|----------|--------|------|--------|
| kpi-1 | Overall Progress | 67.2% | Plan vs Actual | green | progress | +1.7% |
| kpi-2 | Total Tonnage | 450 / 680 | Ton Terpasang | green | weight | |
| kpi-3 | Safety Incident | 0 | Zero Accident | green | safety | |
| kpi-4 | Manpower | 124 | Pekerja On-Site | green | users | |

#### 1d. Sheet "Areas"
| id | name | target | installed | percentage | status | statusLabel | description |
|----|------|--------|-----------|------------|--------|-------------|-------------|
| area-1 | Preheater | 250 | 180 | 72 | green | Aman | Casting di Cyclone 4 |
| area-2 | TAD | 120 | 100 | 83 | green | Aman | Proses curing |
| area-3 | Kiln Hood | 80 | 45 | 56 | yellow | Waspada | Pemasangan anchor |
| area-4 | Clinker Cooler | 230 | 125 | 54 | red | Kritis | Menunggu material SiC |

### 2. Setup Google Apps Script

1. Di Google Sheet, klik **Extensions > Apps Script**
2. Hapus semua kode default
3. Copy-paste kode dari file `google-apps-script/Code.gs` di project ini
4. Klik **Deploy > New Deployment**
5. Pilih tipe: **Web App**
6. Set:
   - **Description**: Castable Dashboard API
   - **Execute as**: Me
   - **Who has access**: Anyone
7. Klik **Deploy**, lalu **Authorize** dan izinkan permission
8. **Copy URL Web App** (berakhiran `/exec`)

### 3. Build Website

```bash
# Clone/download project ini
cd castable-dashboard

# Install dependencies
npm install

# Buat file .env
cp .env.example .env

# Edit .env, paste URL Web App:
# VITE_GAS_URL=https://script.google.com/macros/s/XXXX/exec

# Build
npm run build
```

### 4. Deploy ke GitHub Pages

#### Opsi A: GitHub Web UI (Paling Mudah)
1. Buka [github.com/new](https://github.com/new)
2. Repository name: `castable-dashboard`
3. Pilih **Public**, klik **Create repository**
4. Di halaman repository, klik **"uploading an existing file"**
5. Upload semua file dari folder `dist/` (hasil build)
6. Klik **Commit changes**
7. Buka **Settings > Pages**
8. Source: **Deploy from a branch** > Branch: **main** > Folder: **/(root)**
9. Klik **Save**
10. Tunggu 1-2 menit, akses di `https://USERNAME.github.io/castable-dashboard`

#### Opsi B: Git Command Line
```bash
cd dist
git init
git add .
git commit -m "Deploy dashboard"
git remote add origin https://github.com/USERNAME/castable-dashboard.git
git branch -M main
git push -u origin main
```

Kemudian aktifkan GitHub Pages di Settings > Pages.

### 5. Update URL Web App (Jika Berubah)

Setiap kali deploy ulang Apps Script, URL mungkin berubah:
1. Copy URL Web App baru
2. Update file `.env`
3. Rebuild: `npm run build`
4. Re-deploy ke GitHub

## API Endpoints (Google Apps Script)

| Method | Action | Deskripsi |
|--------|--------|-----------|
| GET | `?action=getAll` | Ambil semua data dashboard |
| POST | `updateHeader` | Update header info |
| POST | `addKPI` | Tambah KPI baru |
| POST | `updateKPI` | Update KPI by ID |
| POST | `deleteKPI` | Hapus KPI by ID |
| POST | `addArea` | Tambah Area baru |
| POST | `updateArea` | Update Area by ID |
| POST | `deleteArea` | Hapus Area by ID |
| POST | `resetAll` | Reset semua data |

## Troubleshooting

### CORS Error
Jika frontend tidak bisa mengakses API:
1. Pastikan Apps Script deploy dengan "Who has access: Anyone"
2. Coba akses URL Web App langsung di browser untuk test
3. Jika masih error, tambahkan `doOptions` handler di Apps Script

### Data Tidak Muncul
1. Cek browser console untuk error
2. Pastikan VITE_GAS_URL sudah diisi dengan benar di `.env`
3. Pastikan sheet names benar: Header, KPIs, Areas (case-sensitive)
4. Pastikan baris header (row 1) ada di setiap sheet

### Routing Tidak Berfungsi di GitHub Pages
Project ini menggunakan HashRouter (`/#/path`) agar routing berfungsi di static hosting seperti GitHub Pages tanpa konfigurasi server.

## License

MIT
