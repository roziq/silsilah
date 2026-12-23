# Silsilah Keluarga Eyang Suramedja

## Pasang
1. Buat repositori GitHub (sebaiknya **Private**), unggah folder `public`, `functions`, dan `README.md`.
2. Cloudflare > Workers & Pages > Create > **Pages** > Connect to Git, pilih repositori.
   - Framework preset: None. Build command: kosong. Build output directory: `public`.
3. Cloudflare > Storage & Databases > **D1** > Create database `silsilah`.
4. Proyek Pages > Settings > Bindings > Add > D1: nama variabel `DB`, database `silsilah`.
5. Settings > Variables and Secrets > tambah Secret `KODE_KELUARGA` (untuk melihat) dan `KODE_ADMIN` (untuk mengubah). Buat panjang dan berbeda.
6. Deployments > Retry deployment agar pengaturan terbaca.

Tabel dibuat otomatis. Kode keluarga hanya untuk melihat. Kode admin bisa mengubah,
jadi berikan hanya ke pengurus dan rutin pakai tombol "Unduh data".
Jangan unggah `silsilah.json` ke GitHub.
