document.addEventListener('DOMContentLoaded', () => {
    
    // --- Mobile Navigation System ---
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    const toggleMenu = () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : 'auto';
    };

    hamburger.addEventListener('click', toggleMenu);

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('active')) {
                toggleMenu();
            }
        });
    });

    // --- Tab Interactivity Architecture ---
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetTab = button.getAttribute('data-tab');

            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));

            button.classList.add('active');
            document.getElementById(targetTab).classList.add('active');
        });
    });

    // --- Active Live Web3Forms Integration ---
    const contactForm = document.getElementById('contactForm');
    const formSuccess = document.getElementById('formSuccess');
    const submitBtn = document.getElementById('submitBtn');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            submitBtn.innerText = "Transmitting to Desk...";
            submitBtn.disabled = true;

            const formData = new FormData(contactForm);
            
            // Your Live Verification Key injected directly
            formData.append("access_key", "50b007a3-7b69-4ebd-9ae0-569dfbc1217a");
            formData.append("subject", "New Table Reservation Request - Nidhivan Kukatpally");

            fetch("https://api.web3forms.com/submit", {
                method: "POST",
                body: formData
            })
            .then(async (response) => {
                let res = await response.json();
                if (res.success) {
                    contactForm.classList.add('hidden');
                    formSuccess.classList.remove('hidden');
                } else {
                    alert("Submission configuration mismatch: " + res.message);
                    submitBtn.innerText = "Confirm Booking Request";
                    submitBtn.disabled = false;
                }
            })
            .catch(error => {
                console.error("Transmission Error:", error);
                alert("Network timeout. Could not establish communication with validation servers.");
                submitBtn.innerText = "Confirm Booking Request";
                submitBtn.disabled = false;
            });
        });
    }
});