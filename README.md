# Aplikasi Laporan Kondisi Lapangan

Aplikasi mobile untuk mencatat laporan kondisi lapangan secara offline. Dibuat dengan React Native (Expo) dan TypeScript, dengan penyimpanan data lokal menggunakan SQLite.

**Nama:** Windi Lestari 
**NIM/NIS:** 41155050240019

## Deskripsi

Petugas lapangan dapat mencatat temuan di suatu lokasi, menandainya dengan status kondisi, dan melihat kembali seluruh laporan yang pernah dibuat. Seluruh data disimpan di perangkat sehingga aplikasi tetap dapat digunakan tanpa koneksi internet.

## Fitur

- **Tambah laporan** berisi lokasi atau titik pantau, status kondisi, dan catatan.
- **Status kondisi** dengan tiga pilihan berwarna: Aman (hijau), Perlu Perbaikan (oranye), dan Bahaya (merah).
- **Daftar laporan** diurutkan dari yang terbaru, lengkap dengan tanggal dan jam pembuatan.
- **Edit laporan** yang sudah tersimpan.
- **Hapus laporan** dengan dialog konfirmasi.
- **Validasi input**: nama lokasi wajib diisi.
- **Penyimpanan offline**: data tetap ada setelah aplikasi ditutup.

## Teknologi

| Komponen | Keterangan |
| --- | --- |
| Framework | React Native dengan Expo |
| Bahasa | TypeScript (.ts dan .tsx) |
| Database | expo-sqlite (API asynchronous) |
| Navigasi | Expo Router (template bawaan Expo) |
| Area aman layar | react-native-safe-area-context |

## Struktur File

```
laporan-lapangan/
├── src/
│   ├── app/
│   │   └── index.tsx          # Halaman utama, memanggil LaporanScreen
│   ├── database.ts            # Inisialisasi tabel dan fungsi CRUD
│   └── LaporanScreen.tsx      # Antarmuka: formulir dan daftar laporan
├── package.json
└── README.md
```

## Struktur Database

Nama database: `laporan_lapangan.db`, tabel `laporan`.

| Kolom | Tipe | Keterangan |
| --- | --- | --- |
| id | INTEGER | Primary key, auto increment |
| lokasi | TEXT | Wajib diisi |
| kondisi | TEXT | Aman, Perlu Perbaikan, atau Bahaya |
| deskripsi | TEXT | Catatan temuan (boleh kosong) |
| tanggal | TEXT | Waktu pembuatan laporan |

## Fungsi CRUD (database.ts)

| Operasi | Fungsi | Keterangan |
| --- | --- | --- |
| Create | `tambahLaporan` | Menambah laporan baru dan mengisi tanggal otomatis |
| Read | `ambilSemuaLaporan` | Mengambil semua laporan, terbaru di atas |
| Update | `updateLaporan` | Mengubah lokasi, kondisi, dan deskripsi berdasarkan id |
| Delete | `hapusLaporan` | Menghapus laporan berdasarkan id |

Fungsi pendukung: `getDBConnection` (koneksi database yang dipakai ulang) dan `initDatabase` (membuat tabel jika belum ada).

## Cara Instalasi dan Menjalankan

Prasyarat: Node.js terpasang, serta aplikasi Expo Go di HP atau emulator Android/iOS.

1. Buat proyek Expo:
   ```
   npx create-expo-app@latest laporan-lapangan
   ```
2. Masuk ke folder proyek:
   ```
   cd laporan-lapangan
   ```
3. Pasang dependensi:
   ```
   npx expo install expo-sqlite react-native-safe-area-context
   ```
4. Salin `database.ts` dan `LaporanScreen.tsx` ke folder `src/`.
5. Ganti isi `src/app/index.tsx` dengan:
   ```tsx
   import LaporanScreen from '../LaporanScreen';

   export default LaporanScreen;
   ```
6. Jalankan aplikasi:
   ```
   npx expo start
   ```
7. Pindai kode QR dengan Expo Go, atau tekan `a` untuk emulator Android.

## Cara Penggunaan

1. Isi **Lokasi / Titik Pantau**, misalnya "Gudang Sektor B".
2. Pilih **Status Kondisi**: Aman, Perlu Perbaikan, atau Bahaya.
3. Isi **Catatan / Deskripsi** (opsional).
4. Tekan **Simpan Laporan**. Laporan muncul di daftar di bawah formulir.
5. Tekan **Edit** pada sebuah laporan untuk mengubahnya, lalu **Update Laporan**. Tekan **Batal** untuk membatalkan pengeditan.
6. Tekan **Hapus** untuk menghapus laporan setelah konfirmasi.

## Tampilan Aplikasi (Bukti Screenshot)

Berikut tangkapan layar aplikasi yang berjalan di perangkat melalui Expo Go.

### 1. Halaman utama (formulir kosong)
![Halaman utama](docs/screenshots/awal.jpeg)

### 2. Tambah laporan (formulir terisi)
![Tambah laporan](docs/screenshots/tambah.jpeg)

### 3. Edit laporan tersimpan
![Daftar laporan](docs/screenshots/edit.jpeg)

### 4. Hapus laporan
![Konfirmasi hapus](docs/screenshots/hapus.jpeg)

## Pengembangan Lanjutan (Saran)

- Lampiran foto temuan menggunakan kamera.
- Pencatatan koordinat GPS otomatis.
- Filter dan pencarian laporan berdasarkan kondisi atau lokasi.
- Ekspor laporan ke CSV atau PDF.
- Build APK menggunakan Expo Application Services (EAS).
