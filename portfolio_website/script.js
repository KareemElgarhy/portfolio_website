// Wait for DOM to load
document.addEventListener('DOMContentLoaded', () => {

    /* =========================================
       PRELOADER LOGIC
       ========================================= */
    const preloader = document.getElementById('preloader');

    // Fallback: wait 1 second minimum + window load time
    setTimeout(() => {
        if (preloader) {
            preloader.classList.add('fade-out');
            setTimeout(() => {
                preloader.style.display = 'none';
            }, 500); // Wait for CSS transition to finish
        }
    }, 1000); // 1 Second Loading Time

    /* =========================================
       NAVIGATION BAR SCROLL EFFECT
       ========================================= */
    const navbar = document.getElementById('navbar');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    /* =========================================
       MOBILE MENU TOGGLE
       ========================================= */
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu when link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    /* =========================================
       ACTIVE LINK ON SCROLL
       ========================================= */
    const sections = document.querySelectorAll('section, header');

    window.addEventListener('scroll', () => {
        let current = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;

            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

    /* =========================================
       TYPED TEXT ANIMATION (HERO SECTION)
       ========================================= */
    const textElements = ["Web Developer", "UI/UX Designer", "Creative Thinker"];
    const typedTextSpan = document.getElementById("typed-text");

    let textArrayIndex = 0;
    let charIndex = 0;

    function type() {
        if (charIndex < textElements[textArrayIndex].length) {
            typedTextSpan.textContent += textElements[textArrayIndex].charAt(charIndex);
            charIndex++;
            setTimeout(type, 100);
        } else {
            setTimeout(erase, 2000);
        }
    }

    function erase() {
        if (charIndex > 0) {
            typedTextSpan.textContent = textElements[textArrayIndex].substring(0, charIndex - 1);
            charIndex--;
            setTimeout(erase, 50);
        } else {
            textArrayIndex++;
            if (textArrayIndex >= textElements.length) textArrayIndex = 0;
            setTimeout(type, 500);
        }
    }

    // Start typing effect
    if (typedTextSpan) {
        setTimeout(type, 1000);
    }

    /* =========================================
       SKILL BARS ANIMATION ON SCROLL
       ========================================= */
    const progressBars = document.querySelectorAll('.progress-bar');

    // Intersection Observer for Skills
    const skillObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progressBar = entry.target;
                const progress = progressBar.getAttribute('data-progress');
                progressBar.style.width = `${progress}%`;
                observer.unobserve(progressBar);
            }
        });
    }, { threshold: 0.5 });

    progressBars.forEach(bar => {
        skillObserver.observe(bar);
    });

    /* =========================================
       TESTIMONIAL SLIDER
       ========================================= */
    const slides = document.querySelectorAll('.testimonial-slide');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.getElementById('slider-prev');
    const nextBtn = document.getElementById('slider-next');

    let currentSlide = 0;
    const maxSlide = slides.length - 1;

    function updateSlider(slideIndex) {
        // Reset all slides and dots
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));

        // Set active class to current
        slides[slideIndex].classList.add('active');
        dots[slideIndex].classList.add('active');
    }

    // Next button
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            currentSlide = currentSlide === maxSlide ? 0 : currentSlide + 1;
            updateSlider(currentSlide);
        });
    }

    // Previous button
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            currentSlide = currentSlide === 0 ? maxSlide : currentSlide - 1;
            updateSlider(currentSlide);
        });
    }

    // Dot navigation
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            currentSlide = index;
            updateSlider(currentSlide);
        });
    });

    // Auto slide
    setInterval(() => {
        if (slides.length > 0) {
            currentSlide = currentSlide === maxSlide ? 0 : currentSlide + 1;
            updateSlider(currentSlide);
        }
    }, 5000);

    /* =========================================
       CONTACT FORM VALIDATION
       ========================================= */
    const contactForm = document.getElementById('contact-form');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            let isValid = true;

            // Validate Name
            const nameInput = document.getElementById('name');
            const nameError = document.getElementById('name-error');
            const nameRegex = /^[\p{L}\s]+$/u; // يسمح بالحروف والمسافات فقط (يدعم العربية والإنجليزية)

            if (nameInput.value.trim() === '' || !nameRegex.test(nameInput.value.trim())) {
                nameError.style.display = 'block';
                nameInput.style.borderColor = 'var(--secondary-color)';
                isValid = false;
            } else {
                nameError.style.display = 'none';
                nameInput.style.borderColor = 'var(--border-color)';
            }

            // Validate Email
            const emailInput = document.getElementById('email');
            const emailError = document.getElementById('email-error');
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailRegex.test(emailInput.value.trim())) {
                emailError.style.display = 'block';
                emailInput.style.borderColor = 'var(--secondary-color)';
                isValid = false;
            } else {
                emailError.style.display = 'none';
                emailInput.style.borderColor = 'var(--border-color)';
            }

            // Validate Message
            const messageInput = document.getElementById('message');
            const messageError = document.getElementById('message-error');
            if (messageInput.value.trim() === '') {
                messageError.style.display = 'block';
                messageInput.style.borderColor = 'var(--secondary-color)';
                isValid = false;
            } else {
                messageError.style.display = 'none';
                messageInput.style.borderColor = 'var(--border-color)';
            }

            // If valid, show success
            if (isValid) {
                const submitBtn = contactForm.querySelector('.submit-btn');
                const btnText = submitBtn.querySelector('.btn-text');
                const btnIcon = submitBtn.querySelector('i');
                const successMsg = document.getElementById('form-success');

                // Simulate sending
                btnText.textContent = 'Sending...';
                btnIcon.className = 'fas fa-spinner fa-spin';
                submitBtn.disabled = true;

                setTimeout(() => {
                    // Reset form
                    contactForm.reset();

                    // Show success message
                    successMsg.style.display = 'block';

                    // Reset button
                    btnText.textContent = 'Send Message';
                    btnIcon.className = 'fas fa-paper-plane';
                    submitBtn.disabled = false;

                    // Hide success message after 4s
                    setTimeout(() => {
                        successMsg.style.display = 'none';
                    }, 4000);

                }, 1500);
            }
        });
    }

    /* =========================================
       SCROLL TO TOP BUTTON
       ========================================= */
    const scrollTopBtn = document.getElementById('scroll-top');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            scrollTopBtn.classList.add('show');
        } else {
            scrollTopBtn.classList.remove('show');
        }
    });

    if (scrollTopBtn) {
        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
});
