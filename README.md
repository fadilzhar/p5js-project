# Canvas Bola Pantul Interaktif (Interactive Bouncing Balls)

## Konsep Proyek
Proyek ini adalah sebuah aplikasi generative art berbasis web yang memanfaatkan library p5.js. Konsep utamanya adalah membuat sebuah kanvas interaktif bertema ruang gelap, di mana pengguna dapat menciptakan objek lingkaran (bola) yang bergerak bebas dan memantul ketika menabrak batas layar browser.

## Fitur & Interaksi
* **Klik Kiri Mouse (Mouse Click):** Berfungsi untuk memunculkan bola baru tepat di posisi kursor mouse berada. Setiap bola yang lahir akan memiliki ukuran, kecepatan gerak, dan warna cerah yang diacak secara otomatis oleh sistem.
* **Tombol 'C' pada Keyboard (Key Pressed):** Berfungsi sebagai fitur reset instan. Jika kanvas dirasa sudah terlalu penuh atau melambat, pengguna cukup menekan tombol 'C' untuk mengosongkan kembali layar.
* **Responsive Canvas:** Ukuran kanvas otomatis mendeteksi dan menyesuaikan diri jika pengguna memperbesar atau memperkecil ukuran jendela browser (window resize).

## Bagian Paling Menantang & Solusi
Bagian yang paling menantang dalam proyek ini adalah menciptakan efek jejak (trail) yang halus pada setiap objek bola saat bergerak. Awalnya, pergerakan bola terasa kaku dan patah-patah karena frame sebelumnya langsung terhapus total oleh background baru.

**Solusinya:**
Saya mengakali hal ini dengan memberikan nilai transparansi (alpha) sebesar `25` pada fungsi `background()` di dalam fungsi utama `draw()`. Dengan trik ini, frame lama tidak langsung hilang dalam satu waktu, melainkan memudar secara perlahan sehingga menghasilkan efek animasi visual yang halus dan modern.

## Referensi
* Logika dasar sistem pemantulan koordinat (bounding box) dipelajari dari dokumentasi contoh dasar p5.js (Bouncing Ball).
* Teknik isolasi style visual menggunakan fungsi `push()` dan `pop()` didapatkan dari halaman referensi p5.js.
