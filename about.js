// Wait until DOM is ready
document.addEventListener("DOMContentLoaded", function () {
    // Sidebar toggle
    function showsidebar() {
        let sidebar = document.querySelector(".sidebar2");
        sidebar.style.display = "flex";
    }

    function hidesidebar() {
        let sidebar = document.querySelector(".sidebar2");
        sidebar.style.display = "none";
    }

    // Expose globally for inline onclick
    window.showsidebar = showsidebar;
    window.hidesidebar = hidesidebar;

    // Newsletter form
    const newsletterEmail = document.getElementById("newsletter-email");
    const newsletterBtn = document.getElementById("newsletter-submit");
    const newsletterMsg = document.getElementById("newsletter-msg");

    // Email validation regex
    function validateEmail(email) {
        const re = /^[a-zA-Z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/;
        return re.test(String(email).toLowerCase());
    }

    // Handle newsletter subscribe
    newsletterBtn.addEventListener("click", function (e) {
        e.preventDefault();
        newsletterMsg.textContent = "";

        const email = newsletterEmail.value.trim();

        if (email === "" || !validateEmail(email)) {
            newsletterMsg.textContent = "Please enter a valid email address.";
            newsletterMsg.style.color = "#cf6679"; // red
            return;
        }

        // Simulated success
        newsletterMsg.textContent = "Thank you for subscribing!";
        newsletterMsg.style.color = "#03dac6"; // green
        newsletterEmail.value = "";

        setTimeout(() => {
            newsletterMsg.textContent = "";
        }, 5000);
    });
});
