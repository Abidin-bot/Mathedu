// Ubah isi website cukup dari file ini.
const DATA = {
  bab: [{
    id: "bilangan-bulat", kelas: 7, topik: "Bilangan", judul: "Bilangan Bulat",
    tujuan: "Siswa dapat menghitung operasi bilangan bulat dan menjelaskannya.",
    materi: [], lkpd: "",
    // Tiap bagian jadi satu titik di peta. Tambah atau kurangi sesuka hati.
    // video = ID YouTube; k = nomor jawaban benar, dihitung dari 0
    bagian: [
      {
        "judul": "Pengenalan",
        "video": "aB0XoMjEYuM",
        "pesan": "Halo! Bilangan di kiri nol itu negatif, di kanan nol positif. Yuk kenalan dulu!",
        "materi": [
          "Bilangan bulat terdiri atas bilangan negatif, nol, dan bilangan positif: …, −3, −2, −1, 0, 1, 2, 3, …",
          "Pada garis bilangan, makin ke kanan nilainya makin besar. Jadi −2 &gt; −5.",
          "Bilangan negatif dipakai, misalnya, untuk suhu di bawah nol atau kedalaman di bawah permukaan laut."
        ],
        "contoh": [
          [
            "Mana yang lebih besar, −7 atau −3?",
            [
              "Letakkan keduanya pada garis bilangan.",
              "−3 berada di sebelah kanan −7.",
              "Jadi −3 &gt; −7."
            ]
          ],
          [
            "Urutkan 2, −4, 0 dari yang terkecil.",
            [
              "Bilangan negatif lebih kecil daripada nol.",
              "Nol lebih kecil daripada bilangan positif.",
              "Urutannya: −4, 0, 2."
            ]
          ]
        ],
        "simulasi": [
          {
            "judul": "Garis bilangan",
            "file": "simulasi/garis-bilangan.html"
          }
        ],
        "soal": [
          {
            "t": "Manakah bilangan bulat negatif?",
            "o": [
              "4",
              "0",
              "−6",
              "2,5"
            ],
            "k": 2,
            "b": "−6 berada di kiri nol."
          },
          {
            "t": "Mana yang paling besar?",
            "o": [
              "−9",
              "−2",
              "−5",
              "−12"
            ],
            "k": 1,
            "b": "−2 paling kanan pada garis bilangan."
          },
          {
            "t": "Lawan dari 8 adalah …",
            "o": [
              "8",
              "−8",
              "0",
              "1/8"
            ],
            "k": 1,
            "b": "Lawan suatu bilangan berjarak sama dari nol di sisi sebaliknya."
          },
          {
            "t": "Suhu 3 °C di bawah nol ditulis …",
            "o": [
              "3 °C",
              "−3 °C",
              "0 °C",
              "30 °C"
            ],
            "k": 1,
            "b": "Di bawah nol ditulis negatif."
          },
          {
            "t": "Urutan dari terkecil yang benar …",
            "o": [
              "0, −1, −2",
              "−2, −1, 0",
              "−1, −2, 0",
              "0, −2, −1"
            ],
            "k": 1,
            "b": "Makin ke kiri makin kecil."
          }
        ]
      },
      {
        "judul": "Penjumlahan",
        "video": "2mwTlUtobeA",
        "pesan": "Menambah bilangan positif artinya ke kanan, menambah bilangan negatif artinya ke kiri.",
        "materi": [
          "Pada garis bilangan, mulai dari bilangan pertama, lalu bergerak sesuai bilangan yang ditambahkan.",
          "Menambah bilangan positif berarti bergerak ke kanan. Menambah bilangan negatif berarti bergerak ke kiri."
        ],
        "contoh": [
          [
            "Hitung −3 + 5.",
            [
              "Mulai di −3.",
              "Geser 5 satuan ke kanan.",
              "Hasilnya 2."
            ]
          ],
          [
            "Hitung 4 + (−6).",
            [
              "Mulai di 4.",
              "Geser 6 satuan ke kiri.",
              "Hasilnya −2."
            ]
          ]
        ],
        "simulasi": [
          {
            "judul": "Garis bilangan",
            "file": "simulasi/garis-bilangan.html"
          }
        ],
        "soal": [
          {
            "t": "−4 + 7 = …",
            "o": [
              "−11",
              "−3",
              "3",
              "11"
            ],
            "k": 2,
            "b": "Dari −4 geser 7 ke kanan."
          },
          {
            "t": "6 + (−2) = …",
            "o": [
              "8",
              "4",
              "−4",
              "−8"
            ],
            "k": 1,
            "b": "Dari 6 geser 2 ke kiri."
          },
          {
            "t": "−5 + (−3) = …",
            "o": [
              "−8",
              "−2",
              "2",
              "8"
            ],
            "k": 0,
            "b": "Dari −5 geser 3 ke kiri."
          },
          {
            "t": "9 + (−9) = …",
            "o": [
              "18",
              "−18",
              "0",
              "9"
            ],
            "k": 2,
            "b": "Bilangan ditambah lawannya hasilnya nol."
          },
          {
            "t": "Suhu −3 °C naik 8 °C. Suhu sekarang …",
            "o": [
              "−11 °C",
              "−5 °C",
              "11 °C",
              "5 °C"
            ],
            "k": 3,
            "b": "−3 + 8 = 5."
          }
        ]
      },
      {
        "judul": "Pengurangan",
        "video": "0XZLk1RAP48",
        "pesan": "Rahasianya: mengurangi sama dengan menambah lawannya!",
        "materi": [
          "Mengurangi sama dengan menambah lawannya: a − b = a + (−b).",
          "Contoh: 4 − (−2) = 4 + 2, karena lawan dari −2 adalah 2."
        ],
        "contoh": [
          [
            "Hitung 4 − (−2).",
            [
              "Ubah menjadi penjumlahan dengan lawannya.",
              "4 − (−2) = 4 + 2.",
              "Hasilnya 6."
            ]
          ],
          [
            "Hitung −5 − 3.",
            [
              "−5 − 3 = −5 + (−3).",
              "Dari −5 geser 3 ke kiri.",
              "Hasilnya −8."
            ]
          ]
        ],
        "simulasi": [
          {
            "judul": "Garis bilangan",
            "file": "simulasi/garis-bilangan.html"
          }
        ],
        "soal": [
          {
            "t": "5 − (−3) = …",
            "o": [
              "8",
              "2",
              "−2",
              "−8"
            ],
            "k": 0,
            "b": "5 − (−3) = 5 + 3."
          },
          {
            "t": "3 − 7 = …",
            "o": [
              "4",
              "−4",
              "10",
              "−10"
            ],
            "k": 1,
            "b": "3 + (−7) = −4."
          },
          {
            "t": "−6 − (−6) = …",
            "o": [
              "−12",
              "12",
              "0",
              "6"
            ],
            "k": 2,
            "b": "−6 + 6 = 0."
          },
          {
            "t": "−2 − 5 = …",
            "o": [
              "3",
              "−3",
              "7",
              "−7"
            ],
            "k": 3,
            "b": "−2 + (−5) = −7."
          },
          {
            "t": "10 − (−4) = …",
            "o": [
              "6",
              "14",
              "−6",
              "−14"
            ],
            "k": 1,
            "b": "10 + 4 = 14."
          }
        ]
      },
      {
        "judul": "Perkalian",
        "video": "0XZLk1RAP48",
        "pesan": "Ingat: tanda sama hasilnya positif, tanda berbeda hasilnya negatif.",
        "materi": [
          "Perkalian adalah penjumlahan berulang, misalnya 3 × (−4) = (−4) + (−4) + (−4) = −12.",
          "Hasil kali dua bilangan tak nol bertanda sama adalah positif. Jika tandanya berbeda, hasilnya negatif."
        ],
        "contoh": [
          [
            "Hitung −6 × 4.",
            [
              "6 × 4 = 24.",
              "Tandanya berbeda.",
              "Hasilnya −24."
            ]
          ],
          [
            "Hitung −5 × (−3).",
            [
              "5 × 3 = 15.",
              "Tandanya sama.",
              "Hasilnya 15."
            ]
          ]
        ],
        "simulasi": [],
        "soal": [
          {
            "t": "−6 × 4 = …",
            "o": [
              "24",
              "−24",
              "−2",
              "10"
            ],
            "k": 1,
            "b": "Tanda berbeda, hasilnya negatif."
          },
          {
            "t": "−7 × (−2) = …",
            "o": [
              "−14",
              "14",
              "−9",
              "9"
            ],
            "k": 1,
            "b": "Tanda sama, hasilnya positif."
          },
          {
            "t": "5 × (−5) = …",
            "o": [
              "25",
              "−25",
              "0",
              "−10"
            ],
            "k": 1,
            "b": "Tanda berbeda, hasilnya negatif."
          },
          {
            "t": "−9 × 0 = …",
            "o": [
              "−9",
              "9",
              "0",
              "1"
            ],
            "k": 2,
            "b": "Bilangan dikali nol hasilnya nol."
          },
          {
            "t": "−2 × (−3) × (−1) = …",
            "o": [
              "6",
              "−6",
              "5",
              "−5"
            ],
            "k": 1,
            "b": "−2 × (−3) = 6, lalu 6 × (−1) = −6."
          }
        ]
      },
      {
        "judul": "Pembagian",
        "video": "jgvhYOluzP0",
        "pesan": "Aturan tandanya sama seperti perkalian. Kamu pasti bisa!",
        "materi": [
          "Pembagian adalah kebalikan perkalian: 12 ÷ 3 = 4 karena 4 × 3 = 12.",
          "Tanda sama menghasilkan bilangan positif, tanda berbeda menghasilkan bilangan negatif. Pembagian dengan nol tidak didefinisikan."
        ],
        "contoh": [
          [
            "Hitung −36 ÷ (−9).",
            [
              "36 ÷ 9 = 4.",
              "Tandanya sama.",
              "Hasilnya 4."
            ]
          ],
          [
            "Hitung −20 ÷ 5.",
            [
              "20 ÷ 5 = 4.",
              "Tandanya berbeda.",
              "Hasilnya −4."
            ]
          ]
        ],
        "simulasi": [],
        "soal": [
          {
            "t": "−36 ÷ (−9) = …",
            "o": [
              "−4",
              "−27",
              "4",
              "27"
            ],
            "k": 2,
            "b": "Tanda sama, hasilnya positif."
          },
          {
            "t": "−45 ÷ 5 = …",
            "o": [
              "9",
              "−9",
              "−40",
              "40"
            ],
            "k": 1,
            "b": "Tanda berbeda, hasilnya negatif."
          },
          {
            "t": "56 ÷ (−8) = …",
            "o": [
              "7",
              "−7",
              "48",
              "−48"
            ],
            "k": 1,
            "b": "Tanda berbeda, hasilnya negatif."
          },
          {
            "t": "0 ÷ (−4) = …",
            "o": [
              "0",
              "−4",
              "4",
              "Tidak didefinisikan"
            ],
            "k": 0,
            "b": "Nol dibagi bilangan tak nol hasilnya nol."
          },
          {
            "t": "7 ÷ 0 = …",
            "o": [
              "0",
              "7",
              "1",
              "Tidak didefinisikan"
            ],
            "k": 3,
            "b": "Pembagian dengan nol tidak didefinisikan."
          }
        ]
      }
    ]
  },
  {
    id: "bilangan-rasional", kelas: 7, topik: "Bilangan", judul: "Bilangan Rasional",
    tujuan: "Siswa dapat menyatakan, membandingkan, dan mengoperasikan bilangan rasional.",
    materi: [
      "<b>A. Di antara dua bilangan bulat</b><br>Di antara dua bilangan bulat masih ada bilangan lain, misalnya 1/2 di antara 0 dan 1.",
      "Bilangan rasional adalah bilangan yang dapat ditulis sebagai a/b, dengan a dan b bilangan bulat dan b ≠ 0. Contohnya 3/4, −2/5, 7 (= 7/1), dan 0,25 (= 1/4).",
      "Dalam bentuk desimal, bilangan rasional berhenti (1/4 = 0,25) atau berulang (1/3 = 0,333…). Bilangan seperti π dan √2 bukan bilangan rasional (disebut irasional).",
      "<b>B. Membandingkan bilangan rasional</b><br>Samakan penyebutnya atau ubah ke desimal. Contoh: 3/5 = 0,6 dan 4/7 ≈ 0,571, jadi 3/5 &gt; 4/7. Pada garis bilangan, bilangan yang lebih kanan bernilai lebih besar.",
      "<b>C. Operasi hitung</b><br>Penjumlahan dan pengurangan: samakan penyebut lalu jumlahkan atau kurangkan pembilang. Contoh: 1/2 + 1/3 = 3/6 + 2/6 = 5/6.",
      "Perkalian: kalikan pembilang dengan pembilang dan penyebut dengan penyebut. Pembagian: kalikan dengan kebalikan pembagi. Contoh: 2/3 ÷ 4/5 = 2/3 × 5/4 = 5/6.",
      "Estimasi membantu memeriksa apakah hasil hitungan masuk akal, misalnya 4,9 × 2,1 kira-kira 5 × 2 = 10."
    ],
    video: "", kanal: "", contoh: [], simulasi: [], lkpd: "", soal: []
  },
  {
    id: "rasio", kelas: 7, topik: "Bilangan", judul: "Rasio",
    tujuan: "Siswa dapat menggunakan rasio, skala, dan laju satuan untuk menyelesaikan masalah.",
    materi: [
      "<b>A. Konsep rasio</b><br>Rasio adalah perbandingan dua besaran, ditulis a : b. Rasio membandingkan secara perkalian, berbeda dengan selisih yang membandingkan secara pengurangan.",
      "Rasio dapat disederhanakan, misalnya 3 : 9 = 1 : 3. Rasio yang nilainya sama disebut rasio ekuivalen.",
      "Dua rasio yang sama membentuk proporsi: jika a : b = c : d, maka a × d = b × c.",
      "<b>B. Skala</b><br>Skala dipakai untuk memperbesar atau memperkecil tanpa mengubah bentuk. Pada peta, skala = jarak pada peta : jarak sebenarnya (satuannya disamakan).",
      "Contoh: skala 1 : 100.000 berarti 1 cm pada peta mewakili 1 km sebenarnya.",
      "<b>C. Laju perubahan satuan</b><br>Rasio dua besaran dengan satuan berbeda disebut laju. Laju satuan membandingkan terhadap 1, misalnya 120 km dalam 2 jam = 60 km per jam."
    ],
    video: "", kanal: "", contoh: [], simulasi: [], lkpd: "", soal: []
  },
  {
    id: "bentuk-aljabar", kelas: 7, topik: "Aljabar", judul: "Bentuk Aljabar",
    tujuan: "Siswa dapat mengenali unsur bentuk aljabar, mengoperasikannya, dan memodelkan situasi.",
    materi: [
      "<b>A. Unsur bentuk aljabar</b><br>Bentuk aljabar memakai huruf untuk mewakili bilangan. Contoh: pola korek api berbentuk persegi membutuhkan 1 + 3n batang untuk n persegi.",
      "Pada 3n + 1: n adalah variabel, 3 adalah koefisien, 1 adalah konstanta, sedangkan 3n dan 1 adalah suku.",
      "<b>B. Sifat dan operasi aljabar</b><br>Sifat komutatif: a + b = b + a. Asosiatif: (a + b) + c = a + (b + c). Distributif: a(b + c) = ab + ac. Komutatif dan asosiatif juga berlaku pada perkalian.",
      "Suku sejenis memiliki variabel yang sama dan dapat digabung: 5x + 7x = 12x dan 15n − 2n = 13n.",
      "Bentuk aljabar yang ekuivalen selalu bernilai sama untuk setiap nilai variabel, misalnya 4(s + 1) = 4s + 4.",
      "<b>C. Pemodelan</b><br>Situasi sehari-hari dapat ditulis dalam bentuk aljabar. Dengan kecepatan 15 m per detik, jarak setelah t detik adalah 15t meter. Jika jarak ke sekolah 5.000 m, sisa jaraknya 5.000 − 15t."
    ],
    video: "", kanal: "", contoh: [], simulasi: [], lkpd: "", soal: []
  },
  {
    id: "kesebangunan", kelas: 7, topik: "Geometri", judul: "Kesebangunan",
    tujuan: "Siswa dapat menggunakan hubungan antarsudut dan kesebangunan untuk menyelesaikan masalah.",
    materi: [
      "<b>A. Hubungan antarsudut</b><br>Sudut berpenyiku berjumlah 90°, sudut berpelurus berjumlah 180°, dan sudut bertolak belakang sama besar.",
      "Jika dua garis sejajar dipotong sebuah garis: sudut sehadap sama besar, sudut berseberangan sama besar, dan sudut dalam sepihak berjumlah 180°.",
      "<b>B. Arti kesebangunan</b><br>Dua bangun sebangun jika bentuknya sama walaupun ukurannya boleh berbeda. Sudut yang bersesuaian sama besar dan sisi yang bersesuaian sebanding.",
      "<b>C. Kesebangunan pada segitiga</b><br>Dua segitiga sebangun jika dua pasang sudutnya sama besar, atau ketiga pasang sisinya sebanding, atau dua pasang sisinya sebanding dengan sudut apit yang sama.",
      "Contoh: segitiga bersisi 3, 4, 5 sebangun dengan segitiga bersisi 6, 8, 10."
    ],
    video: "", kanal: "", contoh: [], simulasi: [], lkpd: "", soal: []
  },
  {
    id: "data-dan-diagram", kelas: 7, topik: "Analisis Data dan Peluang", judul: "Data dan Diagram",
    tujuan: "Siswa dapat melakukan investigasi statistika dan menyajikan data dengan diagram yang tepat.",
    materi: [
      "<b>A. Investigasi statistika</b><br>Langkahnya: merumuskan pertanyaan, mengumpulkan data, mengolah dan menyajikan data, lalu menarik kesimpulan.",
      "<b>B. Macam data</b><br>Data numerik berupa hasil hitung atau ukur, misalnya tinggi badan. Data kategorik berupa kelompok, misalnya makanan favorit. Nomor absen berupa angka tetapi termasuk data kategorik.",
      "<b>C. Diagram dalam statistika</b><br>Diagram membuat data lebih mudah dibaca dan dibandingkan. Baca dulu judul, keterangan, dan satuannya.",
      "<b>D. Diagram batang</b><br>Tinggi atau panjang batang menunjukkan banyaknya data tiap kategori. Cocok untuk membandingkan antarkategori.",
      "<b>E. Diagram lingkaran</b><br>Menunjukkan bagian dari keseluruhan. Sudut pusat = (banyak bagian ÷ total) × 360°. Contoh: bagian 60% memiliki sudut 216°.",
      "<b>F. Memilih diagram</b><br>Pilih diagram sesuai pertanyaan: batang untuk membandingkan, lingkaran untuk persentase dari keseluruhan, garis untuk perubahan dari waktu ke waktu."
    ],
    video: "", kanal: "", contoh: [], simulasi: [], lkpd: "", soal: []
  }],
  // Bank soal. Contoh satu baris (hapus tanda // di depannya):
  // { judul: "Latihan Bilangan Bulat", kelas: 7, file: "https://drive.google.com/..." },
  // file bisa berupa link Google Drive atau "bank-soal/nama-file.pdf"
  bank: [
  ],
  info: [["Selamat datang di AXIOMA", "Bab pertama kelas 7: Bilangan Bulat."]]
};
