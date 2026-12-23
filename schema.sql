-- Database Cloudflare D1 (SQLite) untuk Silsilah Keluarga Eyang Suramedja
-- Aman dijalankan berulang: data yang sudah ada tidak ditimpa.

-- Seluruh data orang disimpan sebagai satu teks JSON (selalu 1 baris)
CREATE TABLE IF NOT EXISTS silsilah (id INTEGER PRIMARY KEY, versi INTEGER, isi TEXT);
INSERT OR IGNORE INTO silsilah VALUES (1, 0, '[]');

-- Satu baris per foto
CREATE TABLE IF NOT EXISTS foto (id TEXT PRIMARY KEY, data TEXT);
