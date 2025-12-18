// Simple form handler for pickup request

document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('pickup-form');
    const messageDiv = document.getElementById('form-message');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            // Simulate form submission
            messageDiv.textContent = 'Thank you! Your pickup request has been received.';
            form.reset();
        });
    }
});
