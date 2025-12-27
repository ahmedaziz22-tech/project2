// ===== Dental Clinic Booking Page JavaScript =====

/**
 * Handle Book Now button click
 */
function handleBookNow() {
    // You can customize this action:
    // Option 1: Open a booking modal
    // Option 2: Redirect to a booking page
    // Option 3: Open WhatsApp with a pre-filled message
    
    const phoneNumber = '1234567890'; // Replace with your actual phone number
    const message = encodeURIComponent('Hello! I would like to book an appointment.');
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;
    
    window.open(whatsappUrl, '_blank');
}

/**
 * Initialize page interactions
 */
document.addEventListener('DOMContentLoaded', function() {
    // Add smooth scroll for any anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Add click animation to button
    const bookBtn = document.querySelector('.book-btn');
    if (bookBtn) {
        bookBtn.addEventListener('mousedown', function() {
            this.style.transform = 'scale(0.98)';
        });
        bookBtn.addEventListener('mouseup', function() {
            this.style.transform = '';
        });
    }

    console.log('Dental Clinic page loaded successfully!');
});

/**
 * Phone number click handler (for mobile)
 */
function callPhone(phoneNumber) {
    window.location.href = `tel:${phoneNumber}`;
}
