# Sistem Informasi Perbandingan Harga Bahan Pokok

## Gambaran singkat
Proyek ini dibuat untuk membantu masyarakat membandingkan harga bahan pokok di beberapa pasar atau wilayah. Pengguna bisa mencari harga suatu barang, melihat perbedaan harga, dan mengurutkan harga dari yang paling murah.

## Masalah yang ingin diselesaikan
Harga bahan pokok bisa berbeda di setiap pasar dan berubah dari waktu ke waktu. Masyarakat harus mencari informasi dari beberapa tempat untuk membandingkannya. Program ini diharapkan bisa membuat proses tersebut lebih mudah.

## Data yang dibutuhkan
Data yang digunakan adalah data harga bahan pokok dari sumber nyata, bukan data contoh yang dibuat sendiri.

Target awal: minimal **50 baris data**.

Data yang akan dicari:
- Tanggal pencatatan
- Nama pasar atau wilayah
- Nama bahan pokok
- Jenis atau kualitas barang (jika tersedia)
- Satuan (kg, liter, dan sebagainya)
- Harga
- Sumber data

Sumber data yang sedang dipertimbangkan:
- PIHPS Bank Indonesia: https://www.bi.go.id/hargapangan
- SISP Kemendag: https://sisp.kemendag.go.id/
- Satu Data Jakarta: https://data.jakarta.go.id/

Sumber dan wilayah yang benar-benar digunakan akan ditentukan setelah dataset diperiksa.

## Struktur data dan algoritma yang digunakan

Rencana awal menggunakan tiga materi berikut:

1. **List**  
   Untuk menyimpan kumpulan data harga dari berbagai pasar dan bahan pokok.

2. **Searching**  
   Untuk mencari harga berdasarkan nama bahan pokok, misalnya beras, gula, atau minyak goreng. Pencarian juga bisa dibatasi berdasarkan wilayah atau pasar.

3. **Sorting**  
   Untuk mengurutkan hasil pencarian berdasarkan harga, dari yang termurah sampai termahal atau sebaliknya.

**Tambahan jika diperlukan: Tree**  
Untuk mengelompokkan data berdasarkan wilayah, misalnya provinsi, kota, lalu pasar.

Catatan: List adalah struktur data, sedangkan Searching dan Sorting adalah algoritma. Perlu dipastikan lagi apakah ketentuan dosen mengizinkan gabungan struktur data dan algoritma sebagai tiga materi.

## Fitur yang direncanakan
- Menampilkan seluruh data harga.
- Mencari bahan pokok tertentu.
- Memilih atau memfilter data berdasarkan wilayah/pasar.
- Membandingkan harga barang yang sama di beberapa pasar.
- Mengurutkan harga dari termurah ke termahal.
- Menampilkan tanggal dan sumber data.

## Cara kerja program
1. Program membaca data harga yang sudah dikumpulkan.
2. Semua data disimpan menggunakan List.
3. Pengguna memilih bahan pokok atau wilayah yang ingin dicari.
4. Program menggunakan Searching untuk menemukan data yang sesuai.
5. Hasilnya diurutkan menggunakan Sorting.
6. Program menampilkan perbandingan harga.

## Hal yang perlu diperhatikan
- Harga hanya dibandingkan jika barang, kualitas, satuan, dan tanggal datanya sesuai atau bisa dibandingkan.
- Data harus mencantumkan sumbernya.
- Program hanya membandingkan data yang tersedia, jadi tidak menyimpulkan bahwa suatu pasar selalu paling murah.

## Progres saat ini
- [x] Menentukan ide studi kasus.
- [ ] Menentukan sumber data final.
- [ ] Mengumpulkan minimal 50 baris data riil.
- [ ] Memeriksa dan merapikan data.
- [ ] Memastikan materi yang digunakan sesuai dengan materi setelah UTS.
- [ ] Membuat dan menguji program.

## Yang masih perlu ditentukan
- Wilayah yang akan dibandingkan: **belum ditentukan**
- Sumber data final: **menunggu hasil pencarian data**
- Periode data: **belum ditentukan**
- Jumlah data yang terkumpul: **belum ada**
- Bahasa pemrograman: **belum ditentukan**
