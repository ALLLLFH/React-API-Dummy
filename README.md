# Form Input dengan API Dummy - React App

Aplikasi React modern dengan form input yang mengirim data ke API dummy dan menampilkan hasilnya.

## Fitur

- ✅ Form input dengan validasi sederhana
- ✅ Integrasi dengan API dummy (JSONPlaceholder)
- ✅ UI glassmorphism dengan background gelembung blur
- ✅ Loading state dan error handling
- ✅ Komentar penjelasan kode

## Instalasi

```bash
npm install
npm start
```

Aplikasi berjalan di `http://localhost:3000`.

## Cara Kerja

1. Pengguna mengisi form (Nama, Email, Pesan).
2. Saat submit, data dikirim via `fetch` ke `https://jsonplaceholder.typicode.com/posts`.
3. API mengembalikan data dengan ID baru, kemudian ditampilkan pada card bergaya glass.

## Struktur Folder

```
react2/
├── public/
│   └── index.html
├── src/
│   ├── App.jsx
│   ├── App.css
│   ├── index.js
│   └── index.css
├── package.json
└── README.md
```

## Teknologi

- React 18
- CSS3 (glassmorphism + efek gelembung blur)
- Fetch API

