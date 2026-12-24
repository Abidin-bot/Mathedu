// Ubah isi website cukup dari file ini.
const DATA = {
  bab: [{
    id: "bilangan-bulat", kelas: 7, topik: "Bilangan", judul: "Bilangan Bulat",
    tujuan: "Siswa dapat menghitung operasi bilangan bulat dan menjelaskannya.",
    materi: [
      "Bilangan bulat terdiri atas bilangan negatif, nol, dan bilangan positif.",
      "Pada garis bilangan, menambah bilangan positif berarti bergerak ke kanan, menambah bilangan negatif bergerak ke kiri.",
      "Mengurangi sama dengan menambah lawannya: a − b = a + (−b).",
      "Hasil kali atau bagi dua bilangan tak nol bertanda sama adalah positif, berbeda tanda adalah negatif."
    ],
    video: "", // isi ID YouTube, yaitu teks setelah "v=" pada alamat video
    kanal: "",
    contoh: [["Hitung −3 + 5.", "Mulai di −3, geser 5 satuan ke kanan. Hasilnya 2."],
             ["Hitung 4 − (−2).", "4 − (−2) = 4 + 2 = 6."]],
    simulasi: [{ judul: "Garis bilangan", file: "simulasi/garis-bilangan.html" }],
    lkpd: "", // contoh: "lkpd/bilangan-bulat.pdf"
    soal: [
      { t: "−4 + 7 = …", o: ["−11", "−3", "3", "11"], k: 2, b: "Dari −4 geser 7 ke kanan." },
      { t: "5 − (−3) = …", o: ["8", "2", "−2", "−8"], k: 0, b: "5 − (−3) = 5 + 3." },
      { t: "−6 × 4 = …", o: ["24", "−24", "−2", "10"], k: 1, b: "Tanda berbeda, hasilnya negatif." },
      { t: "−36 ÷ (−9) = …", o: ["−4", "−27", "4", "27"], k: 2, b: "Tanda sama, hasilnya positif." },
      { t: "Suhu −3 °C naik 8 °C. Suhu sekarang …", o: ["−11 °C", "−5 °C", "11 °C", "5 °C"], k: 3, b: "−3 + 8 = 5." }
    ]
  }],
  info: [["Selamat datang di AXIOMA", "Bab pertama kelas 7: Bilangan Bulat."]]
};
