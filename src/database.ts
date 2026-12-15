import * as SQLite from 'expo-sqlite';

export type KondisiLapangan = 'Aman' | 'Perlu Perbaikan' | 'Bahaya';

export interface LaporanLapangan {
  id: number;
  lokasi: string;
  kondisi: KondisiLapangan;
  deskripsi: string | null;
  tanggal: string;
}

// Koneksi dibuat sekali lalu dipakai ulang (singleton)
let dbPromise: Promise<SQLite.SQLiteDatabase> | null = null;

export const getDBConnection = (): Promise<SQLite.SQLiteDatabase> => {
  if (!dbPromise) {
    dbPromise = SQLite.openDatabaseAsync('laporan_lapangan.db');
  }
  return dbPromise;
};

// Membuat tabel jika belum ada
export const initDatabase = async (): Promise<void> => {
  const db = await getDBConnection();
  await db.execAsync(`
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS laporan (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      lokasi TEXT NOT NULL,
      kondisi TEXT NOT NULL,
      deskripsi TEXT,
      tanggal TEXT NOT NULL
    );
  `);
};

// CREATE: tambah laporan baru
export const tambahLaporan = async (
  lokasi: string,
  kondisi: KondisiLapangan,
  deskripsi: string
): Promise<number> => {
  const db = await getDBConnection();
  const tanggal = new Date().toLocaleString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
  const result = await db.runAsync(
    'INSERT INTO laporan (lokasi, kondisi, deskripsi, tanggal) VALUES (?, ?, ?, ?)',
    [lokasi, kondisi, deskripsi, tanggal]
  );
  return result.lastInsertRowId;
};

// READ: ambil semua laporan (terbaru di atas)
export const ambilSemuaLaporan = async (): Promise<LaporanLapangan[]> => {
  const db = await getDBConnection();
  return db.getAllAsync<LaporanLapangan>(
    'SELECT * FROM laporan ORDER BY id DESC'
  );
};

// UPDATE: ubah laporan yang sudah ada
export const updateLaporan = async (
  id: number,
  lokasi: string,
  kondisi: KondisiLapangan,
  deskripsi: string
): Promise<void> => {
  const db = await getDBConnection();
  await db.runAsync(
    'UPDATE laporan SET lokasi = ?, kondisi = ?, deskripsi = ? WHERE id = ?',
    [lokasi, kondisi, deskripsi, id]
  );
};

// DELETE: hapus laporan berdasarkan ID
export const hapusLaporan = async (id: number): Promise<void> => {
  const db = await getDBConnection();
  await db.runAsync('DELETE FROM laporan WHERE id = ?', [id]);
};
