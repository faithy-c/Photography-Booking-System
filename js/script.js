document.addEventListener("DOMContentLoaded", () => {
    const header = document.querySelector("header");
    const menuToggle = document.querySelector(".menu-toggle");
    const nav = document.querySelector("nav");
    const navLinks = document.querySelectorAll("nav ul li a");
    const sections = document.querySelectorAll("section");
    const galleryItems = document.querySelectorAll(".gallery-item");
    const galleryImages = document.querySelectorAll(".gallery-item img");
    const lightbox = document.querySelector(".lightbox");
    const lightboxImage = document.querySelector(".lightbox-image");
    const closeLightbox = document.querySelector(".close-lightbox");
    const nextBtn = document.querySelector(".next");
    const prevBtn = document.querySelector(".prev");
    let currentImage = 0;

    // navigation scroll effect
    window.addEventListener("scroll", () => {
        if (window.scrollY > 100) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    });

    if (menuToggle && nav) {
        menuToggle.addEventListener("click", () => {
            nav.classList.toggle("active");
            menuToggle.classList.toggle("active");
        });
    }

    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            if (nav) {
                nav.classList.remove("active");
            }
        });
    });

    sections.forEach(section => {
        section.classList.add("hidden");
    });

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15
    });

    sections.forEach(section => {
        observer.observe(section);
    });

    if (galleryImages.length && galleryItems.length && lightbox && lightboxImage) {
        galleryItems.forEach((item, index) => {
            const image = item.querySelector("img");
            if (!image) return;

            item.addEventListener("click", () => {
                currentImage = index;
                lightboxImage.src = image.src;
                lightbox.classList.add("active");
            });
        });

        if (closeLightbox) {
            closeLightbox.addEventListener("click", () => {
                lightbox.classList.remove("active");
            });
        }

        lightbox.addEventListener("click", (event) => {
            if (event.target === lightbox) {
                lightbox.classList.remove("active");
            }
        });

        if (prevBtn) {
            prevBtn.addEventListener("click", () => {
                currentImage--;
                if (currentImage < 0) {
                    currentImage = galleryImages.length - 1;
                }
                lightboxImage.src = galleryImages[currentImage].src;
            });
        }

        if (nextBtn) {
            nextBtn.addEventListener("click", () => {
                currentImage++;
                if (currentImage >= galleryImages.length) {
                    currentImage = 0;
                }
                lightboxImage.src = galleryImages[currentImage].src;
            });
        }

        document.addEventListener("keydown", (event) => {
            if (!lightbox.classList.contains("active")) return;

            if (event.key === "Escape") {
                lightbox.classList.remove("active");
            }

            if (event.key === "ArrowRight") {
                if (nextBtn) nextBtn.click();
            }

            if (event.key === "ArrowLeft") {
                if (prevBtn) prevBtn.click();
            }
        });
    }

    const bookingForm = document.querySelector("#bookingForm");

    if (bookingForm) {
        bookingForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const name = document.querySelector("#name").value.trim();
            const email = document.querySelector("#email").value.trim();
            const phone = document.querySelector("#phone").value.trim();
            const service = document.querySelector("#service").value;
            const date = document.querySelector("#date").value;
            const time = document.querySelector("#time").value;
            const message = document.querySelector("#message").value.trim();

            if (
                name === "" ||
                email === "" ||
                phone === "" ||
                service === "" ||
                date === "" ||
                time === ""
            ) {
                alert("Please fill in all required fields.");
                return;
            }

            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailPattern.test(email)) {
                alert("Please enter a valid email address.");
                return;
            }

            const phonePattern = /^[0-9+\-\s]{10,15}$/;
            if (!phonePattern.test(phone)) {
                alert("Please enter a valid phone number.");
                return;
            }

            const today = new Date().toISOString().split("T")[0];
            if (date < today) {
                alert("Please choose a future booking date.");
                return;
            }

            console.log("Validation Successful!");
            console.log({ name, email, phone, service, date, time, message });
        });
    }
});