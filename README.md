# SubBatch — Tukar Fail Sarikata `.SRT` ke `.VTT` Secara Pukal

**SubBatch** ialah aplikasi web yang membantu anda menukar banyak fail sarikata `.SRT` ke format `.VTT` (WebVTT) dengan cepat, kemas, dan mudah. Aplikasi ini direka khas untuk penyelaras sarikata drama, editor video, dan pencipta kandungan yang mengurus puluhan fail episod sekaligus.

---

## Pautan Aplikasi (Terus Guna)

Anda boleh terus buka dan guna aplikasi ini di pelayar web tanpa perlu pasang apa-apa perisian:

**[Buka Aplikasi SubBatch](https://ais-pre-m22i5cataor6pvu6r5rdcw-396503414143.asia-southeast1.run.app)**

---

## Apa Yang Aplikasi Ini Boleh Buat?

- **Muat Naik Banyak Fail Sekaligus:** Seret & lepas (*drag & drop*) sehingga **50 fail `.SRT`** dalam satu masa.
- **Pembersihan Automatik:** Mengesan dan membuang aksara tersembunyi atau BOM (*Byte Order Mark*) yang sering menyebabkan masalah paparan pada pemain video.
- **Kesan & Baiki Ralat Masa (*Timecode*):** Jika ada sarikata yang masanya bertindih antara satu baris dengan baris sebelumnya, SubBatch akan menandakannya supaya anda boleh betulkan terus dengan satu klik cadangan masa.
- **Kekalkan Nama Fail Asal:** Secara lalai, setiap fail `.VTT` mengekalkan nama fail asal `.SRT` anda (contoh: `ep1_final.srt` → `ep1_final.vtt`). Jika mahu susun semula nama secara pukal (contoh: `Drama_EP01.vtt`), anda boleh matikan suis **"Ikut nama fail asal (.vtt)"** pada skrin semakan.
- **Muat Turun `.ZIP` atau Satu Per Satu:** Muat turun semua fail yang telah ditukar dalam satu fail `.ZIP`, atau muat turun fail individu mengikut keperluan.
- **Dwibahasa (`BM | EN`):** Tukar bahasa paparan antara Bahasa Melayu dan Bahasa Inggeris pada bila-bila masa di bahagian atas kanan.
- **Privasi Terjaga:** Semua fail diproses terus di pelayar web anda sendiri tanpa perlu memuat naik ke pelayan luar.

---

## Cara Guna (3 Langkah Mudah)

1. **Muat Naik Fail `.SRT`**
   Buka pautan aplikasi, kemudian seret dan lepas fail `.SRT` anda ke dalam kotak muat naik (atau klik **"Pilih Fail .SRT"**). Anda juga boleh klik pautan fail contoh untuk mencuba terus dengan 15 fail episod contoh.
2. **Semak & Baiki (Jika Perlu)**
   Semak status setiap fail. Fail yang bersih akan terus sedia untuk ditukar. Jika ada fail bertanda merah (*Error Timecode*), klik **"Baiki"** dan gunakan cadangan masa yang diberi sebelum menekan **"Simpan & Sahkan"**.
3. **Tukar & Muat Turun**
   Klik **"Tukar Semua ke .VTT"**, kemudian pilih **"Muat Turun Semua (.ZIP)"** atau muat turun satu per satu fail `.VTT` yang sudah siap.

---

## Menjalankan Aplikasi Secara Tempatan (Untuk Pembangun)

Jika anda ingin menjalankan projek ini di komputer sendiri:

### Keperluan
- [Node.js](https://nodejs.org/) (versi 18 atau ke atas)

### Langkah Pemasangan

```bash
# 1. Pasang semua pakej yang diperlukan
npm install

# 2. Jalankan aplikasi dalam mod pembangunan
npm run dev
```

Selepas itu, buka pelayar web anda dan layari `http://localhost:3000`.

### Bina Untuk Pengeluaran (*Production Build*)

```bash
npm run build
```

---

## Teknologi Yang Digunakan

- **React + TypeScript + Vite**
- **Tailwind CSS**
- **JSZip** (untuk menjana fail `.ZIP` terus di pelayar web)
- **Lucide React** (ikon antara muka)
