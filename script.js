// 1. Fungsi Toggle Menu Mobile
function toggleMenu() {
    const navLinks = document.getElementById('navLinks');
    // Hanya toggle di layar kecil
    if (window.innerWidth <= 768) {
        navLinks.classList.toggle('active');
    }
}

// 2. Nomor WhatsApp (Ganti dengan nomor Anda)
const myNumber = "6285812268986";

// 3. Fungsi Booking Paket
function bookingWA(packageName) {
    const message = `Hello Tranquil Komodo Spa & Balinese Massage, I would like to book the package: *${packageName}*. Are there any available slots for today?`;
    const url = `https://wa.me/${myNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
}

// 4. Form Kontak ke WhatsApp
document.getElementById('contact-form').addEventListener('submit', function(e) {
    e.preventDefault();

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const msg = document.getElementById('message').value;

    const fullMessage = `*NEW WEBSITE MESSAGE*\n\n*Name:* ${name}\n*Email:* ${email}\n*Message:* ${msg}`;
    const url = `https://wa.me/${myNumber}?text=${encodeURIComponent(fullMessage)}`;

    window.open(url, '_blank');
    this.reset(); // Bersihkan form setelah kirim
});