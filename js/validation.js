// Form validation for booking page
function validateForm() {

    // Clear previous errors
    document.getElementById('nameError').textContent = '';
    document.getElementById('emailError').textContent = '';
    document.getElementById('phoneError').textContent = '';
    document.getElementById('formMessage').textContent = '';

    // Get field values
    var name = document.getElementById('fullName').value.trim();
    var email = document.getElementById('email').value.trim();
    var phone = document.getElementById('phone').value.trim();

    var isValid = true;

    // Validate full name — must not be empty
    if (name === '') {
        document.getElementById('nameError').textContent = 'Full name is required.';
        isValid = false;
    }

    // Validate email — must contain @ and a dot
    if (email === '') {
        document.getElementById('emailError').textContent = 'Email address is required.';
        isValid = false;
    } else if (email.indexOf('@') === -1 || email.indexOf('.') === -1) {
        document.getElementById('emailError').textContent = 'Please enter a valid email address.';
        isValid = false;
    }

    // Validate phone — must be 10 digits
    if (phone === '') {
        document.getElementById('phoneError').textContent = 'Phone number is required.';
        isValid = false;
    } else if (phone.length < 10 || isNaN(phone)) {
        document.getElementById('phoneError').textContent = 'Please enter a valid 10-digit phone number.';
        isValid = false;
    }

    // If all valid show success message
    if (isValid) {
        document.getElementById('formMessage').textContent = 'Your appointment has been booked successfully! We will contact you shortly.';
        document.getElementById('formMessage').style.color = 'green';
        document.getElementById('bookingForm').reset();
        document.getElementById('timeslotsArea').innerHTML = '<p class="slot_placeholder">Please select a doctor first.</p>';
    }
}