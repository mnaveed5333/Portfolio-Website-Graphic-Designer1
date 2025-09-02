// Wait for DOM to load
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

    // Expose globally (for inline onclick in HTML)
    window.showsidebar = showsidebar;
    window.hidesidebar = hidesidebar;

    // Newsletter form
    const newsletterEmail = document.getElementById("newsletter-email");
    const newsletterBtn = document.getElementById("newsletter-submit");
    const newsletterMsg = document.getElementById("newsletter-msg");

    // Email validation function
    function validateEmail(email) {
        const re = /^[a-zA-Z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/;
        return re.test(String(email).toLowerCase());
    }

    // Newsletter subscription
    newsletterBtn.addEventListener("click", function (e) {
        e.preventDefault();
        newsletterMsg.textContent = "";

        const email = newsletterEmail.value.trim();

        if (email === "" || !validateEmail(email)) {
            newsletterMsg.textContent = "Please enter a valid email address.";
            newsletterMsg.style.color = "#cf6679"; // red
            return;
        }

        // Simulated success (replace with EmailJS if needed)
        newsletterMsg.textContent = "Thank you for subscribing!";
        newsletterMsg.style.color = "#03dac6"; // green
        newsletterEmail.value = "";

        setTimeout(() => {
            newsletterMsg.textContent = "";
        }, 5000);
    });

    // (Optional) Hover effect for service cards
    const services = document.querySelectorAll(".service");
    services.forEach(card => {
        card.addEventListener("mouseenter", () => {
            card.style.transform = "translateY(-5px)";
            card.style.transition = "transform 0.3s ease, box-shadow 0.3s ease";
            card.style.boxShadow = "0 4px 12px rgba(0,0,0,0.15)";
        });
        card.addEventListener("mouseleave", () => {
            card.style.transform = "translateY(0)";
            card.style.boxShadow = "none";
        });
    });
});
