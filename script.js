// Fungsi untuk membuka halaman
function bukaHalaman(namaHalaman) {
    // Mengambil semua halaman
    var halaman = document.querySelectorAll(".halaman");

    // Menyembunyikan semua halaman
    for (var i = 0; i < halaman.length; i++) {
        halaman[i].classList.remove("aktif");
    }

    // Menampilkan halaman yang dipilih
    document.getElementById(namaHalaman).classList.add("aktif");

    // Mengambil semua tombol menu
    var tombolMenu = document.querySelectorAll(".menu button");

    // Menghapus status aktif dari semua tombol
    for (var i = 0; i < tombolMenu.length; i++) {
        tombolMenu[i].classList.remove("aktif");
    }

    // Memberi status aktif pada menu yang sedang dibuka
    if (namaHalaman == "beranda") {
        tombolMenu[0].classList.add("aktif");
    }
    else if (namaHalaman == "edukasi") {
        tombolMenu[1].classList.add("aktif");
    }
    else if (namaHalaman == "kuis") {
        tombolMenu[2].classList.add("aktif");
    }
    else if (namaHalaman == "artikel") {
        tombolMenu[3].classList.add("aktif");
    }
    else if (namaHalaman == "bantuan") {
        tombolMenu[4].classList.add("aktif");
    }

    // Kembali ke bagian atas
    window.scrollTo(0, 0);
}

// Membuka Beranda saat website pertama kali dibuka
bukaHalaman("beranda");

// Fungsi untuk mengecek kuis
function cekKuis() {
    var skor = 0;

    var jawaban1 = document.querySelector('input[name="soal1"]:checked');
    var jawaban2 = document.querySelector('input[name="soal2"]:checked');
    var jawaban3 = document.querySelector('input[name="soal3"]:checked');
    var jawaban4 = document.querySelector('input[name="soal4"]:checked');
    var jawaban5 = document.querySelector('input[name="soal5"]:checked');

    if (jawaban1 && jawaban1.value == "b") {
        skor++;
    }

    if (jawaban2 && jawaban2.value == "c") {
        skor++;
    }

    if (jawaban3 && jawaban3.value == "a") {
        skor++;
    }

    if (jawaban4 && jawaban4.value == "b") {
        skor++;
    }

    if (jawaban5 && jawaban5.value == "a") {
        skor++;
    }

    var pesan = "";

    if (skor == 5) {
        pesan = "Pemahaman kamu sangat baik!";
    }
    else if (skor >= 3) {
        pesan = "Pemahaman kamu cukup baik.";
    }
    else {
        pesan = "Yuk, pelajari lagi materi tentang bahaya narkoba.";
    }

    document.getElementById("hasil").innerHTML =
        "Skor kamu: " + skor + " dari 5<br><br>" + pesan;
}

// Fungsi untuk mengulang kuis
function ulangKuis() {
    var pilihan = document.querySelectorAll(
        '#kuis input[type="radio"]'
    );

    for (var i = 0; i < pilihan.length; i++) {
        pilihan[i].checked = false;
    }

    document.getElementById("hasil").innerHTML = "";
}