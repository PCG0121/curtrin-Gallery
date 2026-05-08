// Initialize Lenis for Fast & Smooth Scrolling
const lenis = new Lenis({
    duration: 1.0,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    wheelMultiplier: 1,
    lerp: 0.1,
    infinite: false,
});
function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

// Navigation Toggle
document.addEventListener('DOMContentLoaded', () => {
    // GSAP Text Reveal Animations
    const revealTexts = document.querySelectorAll('.reveal-text');
    revealTexts.forEach(text => {
        const splitText = new SplitType(text, { types: 'words' });
        gsap.from(splitText.words, {
            y: 30,
            opacity: 0,
            duration: 0.7,
            stagger: 0.04,
            ease: "power4.out",
            delay: 0.2
        });
    });

    const revealSubTexts = document.querySelectorAll('.reveal-text-sub');
    revealSubTexts.forEach(text => {
        gsap.from(text, {
            y: 15,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out",
            delay: 0.4
        });
    });

    const menuToggle = document.getElementById('menuToggle');
    const navPanel = document.getElementById('navPanel');
    const siteHeader = document.getElementById('siteHeader');

    if (menuToggle && navPanel) {
        menuToggle.addEventListener('click', () => {
            const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
            menuToggle.setAttribute('aria-expanded', !isExpanded);
            navPanel.classList.toggle('active');
            
            // Toggle icon
            const icon = menuToggle.querySelector('i');
            if (navPanel.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-xmark');
            } else {
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars');
            }
        });
    }

    // Horizontal Styles Slider with GSAP
    const stylesWrapper = document.querySelector(".horizontal-styles-wrapper");
    const stylesContainer = document.getElementById("stylesSliderContainer");
    
    if (stylesWrapper && stylesContainer && window.innerWidth > 900) {
        const totalWidth = stylesWrapper.offsetWidth;
        const viewportWidth = window.innerWidth;
        const scrollAmount = totalWidth - viewportWidth;
        
        gsap.to(stylesWrapper, {
            x: -scrollAmount - 100, // Extra padding
            ease: "none",
            scrollTrigger: {
                trigger: stylesContainer,
                pin: true,
                scrub: 1,
                start: "center center",
                end: () => "+=" + scrollAmount,
                anticipatePin: 1
            }
        });
    }

    // Scroll Header effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            siteHeader.classList.add('scrolled');
        } else {
            siteHeader.classList.remove('scrolled');
        }
    });

    // Hero Carousel Logic
    const slides = document.querySelectorAll('.hero-slide');
    const dots = document.querySelectorAll('.page-dot');
    let currentSlide = 0;
    let slideInterval;

    function goToSlide(index) {
        slides[currentSlide].classList.remove('active');
        dots[currentSlide].classList.remove('active');
        
        currentSlide = index;
        
        slides[currentSlide].classList.add('active');
        dots[currentSlide].classList.add('active');
    }

    function nextSlide() {
        let index = (currentSlide + 1) % slides.length;
        goToSlide(index);
    }

    function startSlideShow() {
        slideInterval = setInterval(nextSlide, 3500); // 3.5 seconds
    }

    if (slides.length > 0) {
        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                clearInterval(slideInterval);
                goToSlide(index);
                startSlideShow();
            });
        });
        startSlideShow();
    }

    // Handle Form Submission
    const quoteForm = document.getElementById('quoteForm');
    if (quoteForm) {
        quoteForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const formData = new FormData(quoteForm);
            const name = formData.get('name');
            const phone = formData.get('phone');
            const service = formData.get('service');
            const message = formData.get('message');

            const whatsappMessage = `Hello Curitran Gallery!%0A%0A` +
                                   `I'm interested in your services.%0A%0A` +
                                   `*Name:* ${name}%0A` +
                                   `*Phone:* ${phone}%0A` +
                                   `*Service:* ${service}%0A` +
                                   `*Message:* ${message}`;

            window.open(`https://wa.me/94700000000?text=${whatsappMessage}`, '_blank');
        });
    }

    // Filter toggles for mobile/accordion style
    const filterTitles = document.querySelectorAll(".filter-title");
    filterTitles.forEach(title => {
        title.addEventListener("click", () => {
            const icon = title.querySelector("i");
            const filterList = title.nextElementSibling;
            
            if (filterList.style.display === "none") {
                filterList.style.display = "flex";
                icon.classList.replace("fa-plus", "fa-minus");
            } else {
                filterList.style.display = "none";
                icon.classList.replace("fa-minus", "fa-plus");
            }
        });
    });

    // Gallery filtering
    const galleryFilters = document.querySelectorAll(".gallery-filter-item");
    const galleryItems = document.querySelectorAll(".masonry-item");

    if (galleryFilters.length > 0) {
        galleryFilters.forEach(filter => {
            filter.addEventListener("click", () => {
                galleryFilters.forEach(f => f.classList.remove("active"));
                filter.classList.add("active");

                // Simple reveal effect for demo
                galleryItems.forEach(item => {
                    item.style.opacity = "0";
                    item.style.transition = "opacity 0.3s ease";
                    setTimeout(() => {
                        item.style.opacity = "1";
                    }, 300);
                });
            });
        });
    }
});
