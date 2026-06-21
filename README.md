# IQ.ku Web Apps

Aplikasi web untuk tes IQ, DISC, MBTI, dan RAISEC.

## Cara Menjalankan

1. Pastikan Node.js terinstall (https://nodejs.org)
2. Buka terminal/command prompt
3. Masuk ke folder "IQ.ku Web Apps"
4. Jalankan: `node server.js`
5. Buka browser dan akses: `http://localhost:3456`

## Fitur

- Tes IQ (25 soal, 30 menit)
- Tes DISC (24 soal, 20 menit)
- Tes MBTI (20 soal, 15 menit)
- Tes RAISEC (30 soal, 20 menit)
- Hasil tes detail dengan rekomendasi
- Riwayat tes tersimpan di browser
- Fitur bagikan hasil (WhatsApp, Bluetooth, Copy)
- Mode gelap/terang
- Profil pengguna (nama & umur)

## Akses Jaringan Lokal

Untuk mengakses dari perangkat lain di jaringan yang sama:
1. Cari IP address komputer Anda (ipconfig)
2. Akses: `http://[IP_ADDRESS]:3456`
3. Halaman share: `http://[IP_ADDRESS]:3456/share`

## Catatan

- Data tersimpan di localStorage browser
- Fitur login opsional (bisa diaktifkan di Pengaturan)
- Untuk versi desktop, gunakan Electron (folder IQ.ku utama)
- Untuk versi Android, gunakan Capacitor (folder IQ.ku utama)