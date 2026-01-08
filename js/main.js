/* ========================================
   EasyTech Portfolio - Main JavaScript
   ======================================== */

'use strict';

// ========== Initialization on DOM Load ==========
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initNavbar();
    initSmoothScroll();
    initScrollTop();
    initPortfolioFilter();
    initContactForm();
    initAOS();
});

// ========== Navbar Functionality ==========
function initNavbar() {
    const navbar = document.getElementById('mainNavbar');
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');

    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Active nav link on scroll
    window.addEventListener('scroll', function() {
        let current = '';
        const sections = document.querySelectorAll('section[id]');

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.pageYOffset >= sectionTop - 200) {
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

    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            const navbarCollapse = document.querySelector('.navbar-collapse');
            if (navbarCollapse.classList.contains('show')) {
                const bsCollapse = new bootstrap.Collapse(navbarCollapse);
                bsCollapse.hide();
            }
        });
    });
}

// ========== Smooth Scroll ==========
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');

            // Skip if href is just "#"
            if (href === '#' || href === '#!') {
                return;
            }

            const target = document.querySelector(href);

            if (target) {
                e.preventDefault();

                const offsetTop = target.offsetTop - 80; // Offset for fixed navbar

                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ========== Scroll to Top Button ==========
function initScrollTop() {
    const scrollTopBtn = document.getElementById('scrollTop');

    if (!scrollTopBtn) return;

    // Show/hide button on scroll
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            scrollTopBtn.classList.add('show');
        } else {
            scrollTopBtn.classList.remove('show');
        }
    });

    // Scroll to top on click
    scrollTopBtn.addEventListener('click', function(e) {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ========== Portfolio Filter ==========
function initPortfolioFilter() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    if (filterBtns.length === 0) return;

    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remove active class from all buttons
            filterBtns.forEach(b => b.classList.remove('active'));

            // Add active class to clicked button
            this.classList.add('active');

            const filterValue = this.getAttribute('data-filter');

            // Filter portfolio items
            portfolioItems.forEach(item => {
                if (filterValue === 'all') {
                    item.classList.remove('hide');
                    // Add fade-in animation
                    item.style.animation = 'fadeInUp 0.5s ease';
                } else {
                    const category = item.getAttribute('data-category');
                    if (category === filterValue) {
                        item.classList.remove('hide');
                        item.style.animation = 'fadeInUp 0.5s ease';
                    } else {
                        item.classList.add('hide');
                    }
                }
            });
        });
    });
}

// ========== Contact Form Handling ==========
function initContactForm() {
    const contactForm = document.getElementById('contactForm');

    if (!contactForm) return;

    // Real-time validation
    const inputs = contactForm.querySelectorAll('input, textarea');

    inputs.forEach(input => {
        // Validate on blur
        input.addEventListener('blur', function() {
            validateField(this);
        });

        // Validate on input (real-time)
        input.addEventListener('input', function() {
            if (this.classList.contains('is-invalid') || this.classList.contains('is-valid')) {
                validateField(this);
            }
        });
    });

    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        e.stopPropagation();

        // Validate all fields
        let isValid = true;
        inputs.forEach(input => {
            if (!validateField(input)) {
                isValid = false;
            }
        });

        contactForm.classList.add('was-validated');

        if (!isValid) {
            showFormMessage('danger', 'يرجى تصحيح الأخطاء في النموذج قبل الإرسال.');
            return;
        }

        // Check form validity
        if (!contactForm.checkValidity()) {
            return;
        }

        // Get form data
        const formData = {
            name: document.getElementById('name').value.trim(),
            email: document.getElementById('email').value.trim(),
            phone: document.getElementById('phone').value.trim(),
            subject: document.getElementById('subject').value.trim(),
            message: document.getElementById('message').value.trim()
        };

        // Show loading state
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const btnText = submitBtn.querySelector('.btn-text');
        const btnLoading = submitBtn.querySelector('.btn-loading');

        btnText.classList.add('d-none');
        btnLoading.classList.remove('d-none');
        submitBtn.disabled = true;

        // Send email using EmailJS
        if (window.EmailJSConfig) {
            EmailJSConfig.sendEmail(formData)
                .then((response) => {
                    console.log('Email sent successfully!', response);

                    // Show success message
                    showFormMessage('success', 'تم إرسال رسالتك بنجاح! سنتواصل معك قريباً.');

                    // Reset form
                    contactForm.reset();
                    contactForm.classList.remove('was-validated');

                    // Remove validation classes
                    inputs.forEach(input => {
                        input.classList.remove('is-valid', 'is-invalid');
                    });

                    // Reset button state
                    btnText.classList.remove('d-none');
                    btnLoading.classList.add('d-none');
                    submitBtn.disabled = false;
                })
                .catch((error) => {
                    console.error('Failed to send email:', error);

                    // Show error message
                    showFormMessage('danger', 'عذراً، حدث خطأ أثناء إرسال الرسالة. يرجى المحاولة مرة أخرى.');

                    // Reset button state
                    btnText.classList.remove('d-none');
                    btnLoading.classList.add('d-none');
                    submitBtn.disabled = false;
                });
        } else {
            // Fallback if EmailJS is not configured
            console.warn('EmailJS not configured. Form data:', formData);

            showFormMessage('danger', 'خدمة البريد الإلكتروني غير متاحة حالياً. يرجى التواصل معنا مباشرة.');

            // Reset button state
            btnText.classList.remove('d-none');
            btnLoading.classList.add('d-none');
            submitBtn.disabled = false;
        }
    });
}

// Validate individual field
function validateField(field) {
    const value = field.value.trim();

    // Check if field is required and empty
    if (field.hasAttribute('required') && value === '') {
        field.classList.add('is-invalid');
        field.classList.remove('is-valid');
        return false;
    }

    // Check minlength
    if (field.hasAttribute('minlength')) {
        const minLength = parseInt(field.getAttribute('minlength'));
        if (value.length < minLength && value.length > 0) {
            field.classList.add('is-invalid');
            field.classList.remove('is-valid');
            return false;
        }
    }

    // Check pattern
    if (field.hasAttribute('pattern') && value !== '') {
        const pattern = new RegExp(field.getAttribute('pattern'));
        if (!pattern.test(value)) {
            field.classList.add('is-invalid');
            field.classList.remove('is-valid');
            return false;
        }
    }

    // Email validation
    if (field.type === 'email' && value !== '') {
        const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        if (!emailPattern.test(value)) {
            field.classList.add('is-invalid');
            field.classList.remove('is-valid');
            return false;
        }
    }

    // Phone validation (Egyptian numbers)
    if (field.type === 'tel' && value !== '') {
        const phonePattern = /^(010|011|012|015)[0-9]{8}$/;
        if (!phonePattern.test(value)) {
            field.classList.add('is-invalid');
            field.classList.remove('is-valid');
            return false;
        }
    }

    // If all checks pass
    if (value !== '' || !field.hasAttribute('required')) {
        if (value !== '') {
            field.classList.add('is-valid');
            field.classList.remove('is-invalid');
        } else {
            field.classList.remove('is-valid', 'is-invalid');
        }
        return true;
    }

    return true;
}

function showFormMessage(type, message) {
    const formMessage = document.getElementById('formMessage');

    if (!formMessage) return;

    // Remove existing classes
    formMessage.classList.remove('alert-success', 'alert-danger', 'd-none');

    // Add appropriate class
    if (type === 'success') {
        formMessage.classList.add('alert-success');
    } else {
        formMessage.classList.add('alert-danger');
    }

    // Set message
    formMessage.textContent = message;

    // Hide after 5 seconds
    setTimeout(() => {
        formMessage.classList.add('d-none');
    }, 5000);
}

// ========== Initialize AOS (Animate On Scroll) ==========
function initAOS() {
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 1000,
            easing: 'ease-in-out',
            once: true,
            mirror: false,
            offset: 100
        });
    }
}

// ========== Helper Functions ==========

// Debounce function for performance
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Check if element is in viewport
function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

// ========== Auto-play Carousel Control ==========
document.addEventListener('DOMContentLoaded', function() {
    const carousel = document.getElementById('testimonialsCarousel');

    if (carousel) {
        // Auto-play carousel
        const bsCarousel = new bootstrap.Carousel(carousel, {
            interval: 5000,
            wrap: true,
            keyboard: true
        });

        // Pause on hover
        carousel.addEventListener('mouseenter', function() {
            bsCarousel.pause();
        });

        carousel.addEventListener('mouseleave', function() {
            bsCarousel.cycle();
        });
    }
});

// ========== Form Validation Enhancement ==========
document.addEventListener('DOMContentLoaded', function() {
    const forms = document.querySelectorAll('.needs-validation');

    Array.from(forms).forEach(form => {
        form.addEventListener('submit', event => {
            if (!form.checkValidity()) {
                event.preventDefault();
                event.stopPropagation();
            }
            form.classList.add('was-validated');
        }, false);
    });
});

// ========== Prevent Default for Empty Links ==========
document.addEventListener('DOMContentLoaded', function() {
    const emptyLinks = document.querySelectorAll('a[href="#"]');

    emptyLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
        });
    });
});

// ========== Loading Screen (Optional) ==========
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
});

// ========== Performance Optimizations ==========

// Lazy loading for images (if needed)
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.classList.add('loaded');
                    observer.unobserve(img);
                }
            }
        });
    });

    const lazyImages = document.querySelectorAll('img[data-src]');
    lazyImages.forEach(img => imageObserver.observe(img));
}

// ========== Accessibility Enhancements ==========

// Add keyboard navigation for modals
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        const modals = document.querySelectorAll('.modal.show');
        modals.forEach(modal => {
            const bsModal = bootstrap.Modal.getInstance(modal);
            if (bsModal) {
                bsModal.hide();
            }
        });
    }
});

// Focus trap for modals
document.addEventListener('DOMContentLoaded', function() {
    const modals = document.querySelectorAll('.modal');

    modals.forEach(modal => {
        modal.addEventListener('shown.bs.modal', function() {
            const focusableElements = modal.querySelectorAll(
                'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
            );

            if (focusableElements.length > 0) {
                focusableElements[0].focus();
            }
        });
    });
});

// ========== Print Styles Helper ==========
window.addEventListener('beforeprint', function() {
    document.body.classList.add('printing');
});

window.addEventListener('afterprint', function() {
    document.body.classList.remove('printing');
});

// ========== Console Log (Development) ==========
console.log('%cEasyTech Portfolio Website', 'color: #00b4d8; font-size: 24px; font-weight: bold;');
console.log('%cSmart Tech, Simple Life', 'color: #0077b6; font-size: 14px;');
console.log('Website loaded successfully!');
