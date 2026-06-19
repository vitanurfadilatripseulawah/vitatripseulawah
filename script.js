// 4. Background Gambar Dinamis (Slideshow Hero)
const backgroundImages = [
    "url('assets/selawah (1).jpeg')",
    "url('assets/selawah (2).jpeg')",
    "url('assets/selawah (3).jpeg')",
    "url('assets/selawah (4).jpeg')",
    "url('assets/selawah (5).jpeg')",
    "url('assets/selawah (6).jpeg')",
    "url('assets/selawah (7).jpeg')"
];

let currentBgIndex = 0;
const heroSection = document.querySelector('.hero');

// Set background awal
if (heroSection) {
    heroSection.style.backgroundImage = backgroundImages[0];
}

function gantiBackground() {
    currentBgIndex = (currentBgIndex + 1) % backgroundImages.length;
    if (heroSection) {
        heroSection.style.backgroundImage = backgroundImages[currentBgIndex];
    }
}

// Ganti background setiap 5 detik (5000 ms)
setInterval(gantiBackground, 5000);


// 3. Fungsi Tombol Interaktif: Memainkan Video di Modal (BARU)
function mainkanVideo() {
    const video = document.getElementById('videoPlayer');
    if (video) {
        video.play(); // Mulai memutar video
    }
}

// Fungsi untuk menghentikan video saat modal ditutup (agar suara tidak terus berbunyi)
function hentikanVideo() {
    const video = document.getElementById('videoPlayer');
    if (video) {
        video.pause();
        video.currentTime = 0; // Kembalikan video ke detik 0
    }
}

// Event listener bawaan Bootstrap: Pastikan video mati jika user klik di luar area modal
const modalElement = document.getElementById('videoModal');
if (modalElement) {
    modalElement.addEventListener('hidden.bs.modal', function () {
        hentikanVideo();
    });
}


// 8. Galeri Slider Logic
let slideIndex = 0;
const slides = document.querySelectorAll('.slide');

function showSlide(n) {
    if (slides.length === 0) return;
    
    // Reset semua slide
    slides.forEach(slide => slide.classList.remove('active'));
    
    // Hitung index yang benar (looping)
    slideIndex = n;
    if (slideIndex >= slides.length) { slideIndex = 0; }
    if (slideIndex < 0) { slideIndex = slides.length - 1; }
    
    // Tampilkan slide yang aktif
    slides[slideIndex].classList.add('active');
}

function changeSlide(n) {
    showSlide(slideIndex + n);
}

// Inisialisasi slide pertama
if (slides.length > 0) {
    showSlide(slideIndex);
}

// Opsional: Auto-play slider galeri setiap 4 detik
setInterval(() => {
    changeSlide(1);
}, 4000);


// 10. Tombol Daftar (Form Processing)
const formPendaftaran = document.getElementById('formPendaftaran');
if (formPendaftaran) {
    formPendaftaran.addEventListener('submit', function(event) {
        event.preventDefault(); // Mencegah reload halaman
        
        // Ambil data dari input
        const nama = document.getElementById('nama').value;
        const whatsapp = document.getElementById('whatsapp').value;
        const jumlah = document.getElementById('jumlah').value;
        
        // Simulasi pemrosesan data
        console.log("Data Peserta:", { nama, whatsapp, jumlah });
        
        // Tampilkan pesan sukses ke pengguna
        alert(`Terima kasih, ${nama}! Pendaftaran untuk ${jumlah} orang berhasil diterima. Kami akan menghubungi Anda melalui WhatsApp (${whatsapp}) untuk konfirmasi selanjutnya.`);
        
        // Reset form setelah berhasil
        this.reset();
    });
}