# Portofolio Bang Mansur (HTML + CSS + JS)

Template portofolio statis: HTML, CSS dan sedikit JavaScript biasa. Tanpa framework dan tanpa build.

## Sumber
Konversi dari [ubaimutl/react-portfolio](https://github.com/ubaimutl/react-portfolio) (commit `ceb60ff`), karya **Ubai Mutl**, lisensi MIT. Lisensi asli ada di `LICENSE`.

## Pakai
Buka `index.html`, atau upload semua file ke hosting statis.

- Isi teks: `index.html`, `about.html`, `portfolio.html`, `contact.html`
- Warna dan foto profil: `css/style.css`
- Kalau dipakai sebagai template, ganti nama, kontak, foto, dan daftar project dengan punyamu

## Fitur
- Kursor animasi, tema gelap/terang tersimpan, transisi geser antar halaman, ikon sosial
- Transisi halaman memakai CSS View Transitions; di browser yang belum mendukung, halaman berpindah tanpa animasi

## Form kontak (EmailJS)
Isi `serviceId`, `templateId`, `publicKey` di `js/main.js` dari [emailjs.com](https://www.emailjs.com). Variabel template: `from_name`, `user_name`, `to_name`, `message`. Selama kosong, form memakai `mailto:`.

Public key EmailJS memang terlihat di browser; batasi domain di dashboard EmailJS. Jangan taruh private key di sini.

## Ikon
[Font Awesome Free](https://fontawesome.com), lisensi CC BY 4.0.
