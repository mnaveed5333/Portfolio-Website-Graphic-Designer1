// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize EmailJS (replace 'YOUR_PUBLIC_KEY' with your actual EmailJS public key)
    emailjs.init('YOUR_PUBLIC_KEY'); // Replace with your EmailJS public key

    // Sidebar toggle functions
    function showsidebar() {
        let sidebar = document.querySelector('.sidebar2');
        sidebar.style.display = 'flex';
    }

    function hidesidebar() {
        let sidebar = document.querySelector('.sidebar2');
        sidebar.style.display = 'none';
    }

    // Expose functions to global scope for onclick attributes
    window.showsidebar = showsidebar;
    window.hidesidebar = hidesidebar;

    // Contact form elements
    const nameInput = document.getElementById('contact-name');
    const emailInput = document.getElementById('contact-email');
    const subjectInput = document.getElementById('contact-subject');
    const messageInput = document.getElementById('contact-message');
    const submitBtn = document.getElementById('contact-submit');
    const successMsg = document.getElementById('success-msg');
    const errorName = document.getElementById('error-name');
    const errorEmail = document.getElementById('error-email');
    const errorSubject = document.getElementById('error-subject');
    const errorMessage = document.getElementById('error-message');

    // Newsletter form elements
    const newsletterEmail = document.getElementById('newsletter-email');
    const newsletterBtn = document.getElementById('newsletter-submit');
    const newsletterMsg = document.getElementById('newsletter-msg');

    // Email validation function
    function validateEmail(email) {
        const re = /^[a-zA-Z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/;
        return re.test(String(email).toLowerCase());
    }

    // Clear previous errors
    function clearErrors() {
        errorName.textContent = '';
        errorEmail.textContent = '';
        errorSubject.textContent = '';
        errorMessage.textContent = '';
        successMsg.textContent = '';
    }

    // Contact form submission
    submitBtn.addEventListener('click', function(e) {
        e.preventDefault();
        clearErrors();
        let valid = true;

        // Validate name
        if (nameInput.value.trim().length < 3) {
            errorName.textContent = 'Enter a valid name (min 3 chars)';
            valid = false;
        }

        // Validate email
        if (emailInput.value.trim() === '' || !validateEmail(emailInput.value.trim())) {
            errorEmail.textContent = 'Enter a valid email';
            valid = false;
        }

        // Validate subject
        if (subjectInput.value.trim().length < 3) {
            errorSubject.textContent = 'Enter a valid subject';
            valid = false;
        }

        // Validate message
        if (messageInput.value.trim().length < 10) {
            errorMessage.textContent = 'Message must be at least 10 characters';
            valid = false;
        }

        if (valid) {
            // Send email via EmailJS
            emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', {
                from_name: nameInput.value,
                from_email: emailInput.value,
                to_email: 'ahsanhammad9898@gmail.com',
                subject: subjectInput.value,
                message: messageInput.value
            }).then(function(response) {
                successMsg.textContent = 'Message sent successfully!';
                successMsg.style.color = '#03dac6';
                nameInput.value = '';
                emailInput.value = '';
                subjectInput.value = '';
                messageInput.value = '';
                setTimeout(() => successMsg.textContent = '', 5000);
            }, function(error) {
                successMsg.textContent = 'Failed to send message. Try again!';
                successMsg.style.color = '#cf6679';
            });
        }
    });

    // Newsletter subscription
    newsletterBtn.addEventListener('click', function(e) {
        e.preventDefault();
        newsletterMsg.textContent = '';
        const email = newsletterEmail.value.trim();

        if (email === '' || !validateEmail(email)) {
            newsletterMsg.textContent = 'Please enter a valid email address.';
            newsletterMsg.classList.add('error');
            return;
        }

        // Simulate newsletter subscription (replace with actual EmailJS or backend call if needed)
        newsletterMsg.textContent = 'Thank you for subscribing!';
        newsletterMsg.classList.remove('error');
        newsletterEmail.value = '';
        setTimeout(() => {
            newsletterMsg.textContent = '';
        }, 5000);
    });
});