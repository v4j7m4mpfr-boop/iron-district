
// ===== IRON DISTRICT INTERACTIONS =====


// ===== MOBILE MENU =====

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        menuToggle.classList.toggle("active");
        navLinks.classList.toggle("active");
    });

    document.querySelectorAll(".nav-links a").forEach(link => {
        link.addEventListener("click", () => {
            menuToggle.classList.remove("active");
            navLinks.classList.remove("active");
        });
    });
}


// ===== BOOKING FORM =====

const bookingForm = document.getElementById("bookingForm");

if (bookingForm) {
    bookingForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = bookingForm.querySelector('input[type="text"]').value;
        const membership = bookingForm.querySelector("select").value;

        alert(
            "WELCOME TO IRON DISTRICT, " +
            name +
            "! Your " +
            membership +
            " membership request has been received."
        );

        bookingForm.reset();
    });
}

// ===== NAVBAR SCROLL =====

window.addEventListener("scroll", () => {
    const navbar = document.querySelector(".navbar");

    if (navbar) {
        if (window.scrollY > 50) {
            navbar.style.background = "rgba(8, 10, 8, 0.95)";
            navbar.style.backdropFilter = "blur(15px)";
        } else {
            navbar.style.background = "transparent";
            navbar.style.backdropFilter = "none";
        }
    }
});

// ===== CINEMATIC SCROLL REVEAL =====

const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("reveal-active");
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12
});

const revealElements = document.querySelectorAll(
    ".about, .programs, .gym-gallery, .results, .coaches, .testimonials, .membership, .contact, .gallery-item, .coach-card, .testimonial-card, .plan, .result-item"
);

revealElements.forEach(element => {
    element.classList.add("reveal-element");
    revealObserver.observe(element);
});

// ===== ANIMATED COUNTERS =====

const counters = document.querySelectorAll(".counter");

const counterObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const counter = entry.target;
            const target = Number(counter.dataset.target);
            const duration = 1800;
            const startTime = performance.now();

            function animate(currentTime = performance.now()) {
                const progress = Math.min(
                    (currentTime - startTime) / duration,
                    1
                );

                const eased = 1 - Math.pow(1 - progress, 4);
                const current = Math.floor(target * eased);

                counter.textContent = current.toLocaleString("en-US");

                if (progress < 1) {
                    requestAnimationFrame(animate);
                } else {
                    counter.textContent = target.toLocaleString("en-US");
                }
            }

            requestAnimationFrame(animate);
            observer.unobserve(counter);
        }
    });
}, {
    threshold: 0.3
});

counters.forEach(counter => {
    counterObserver.observe(counter);
});
