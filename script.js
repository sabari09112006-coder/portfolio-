// =========================
// Active Navigation
// =========================
const links = document.querySelectorAll("nav a");
const current = window.location.pathname.split("/").pop();

links.forEach(link => {
    if (link.getAttribute("href") === current) {
        link.classList.add("active");
    }
});

// =========================
// Contact Form
// =========================
const form = document.getElementById("contactForm");

if (form) {
    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        const data = {
            name: document.getElementById("name").value,
            email: document.getElementById("email").value,
            subject: document.getElementById("subject").value,
            message: document.getElementById("message").value
        };

        try {
            const response = await fetch("https://formsubmit.co/ajax/sabari09112006@gmail.com", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                },
                body: JSON.stringify(data)
            });

            const result = await response.json();

            if (!response.ok || String(result.success) !== "true") {
                throw new Error(result.message);
            }

            alert("Message sent!");
            form.reset();

        } catch (err) {
            console.error(err);
            alert("Message not sent. Please email me directly.");
        }
    });
}

// =========================
// Card Hover
// =========================
const cards = document.querySelectorAll(".home-card,.project-card,.education-card,.skill-card,.info-card,.soft-card,.achievement-card,.timeline-box");

cards.forEach(card => {
    card.addEventListener("mouseenter", () => {
        card.style.transform = "translateY(-15px)";
        card.style.transition = "0.4s ease";
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform = "translateY(0)";
    });
});

// =========================
// Header Scroll Effect
// =========================
const header = document.querySelector("header");

if (header) {
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            header.style.background = "rgba(20,8,31,0.95)";
            header.style.backdropFilter = "blur(18px)";
        } else {
            header.style.background = "rgba(20,8,31,0.88)";
            header.style.backdropFilter = "blur(18px)";
        }
    });
}

// =========================
// Website Timer
// =========================
let totalSeconds = 0;

function startWebsiteTimer() {
    totalSeconds++;

    const timer = document.getElementById("timer");

    if (timer) {
        const hours = Math.floor(totalSeconds / 3600);
        const minutes = Math.floor((totalSeconds % 3600) / 60);
        const seconds = totalSeconds % 60;

        timer.textContent =
            String(hours).padStart(2, "0") + ":" +
            String(minutes).padStart(2, "0") + ":" +
            String(seconds).padStart(2, "0");
    }
}

setInterval(startWebsiteTimer, 1000);