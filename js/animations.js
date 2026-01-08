/* ========================================
   Animations and Interactive Effects
   ======================================== */

'use strict';

// ========== Counter Animation ==========
const CounterAnimation = {
    init() {
        const counters = document.querySelectorAll('.stat-number');

        if (counters.length === 0) return;

        // Create intersection observer
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                    this.animateCounter(entry.target);
                    entry.target.classList.add('counted');
                }
            });
        }, {
            threshold: 0.5
        });

        // Observe all counters
        counters.forEach(counter => observer.observe(counter));
    },

    animateCounter(element) {
        const target = parseInt(element.getAttribute('data-count'));
        const duration = 2000; // 2 seconds
        const step = target / (duration / 16); // 60fps
        let current = 0;

        const updateCounter = () => {
            current += step;

            if (current < target) {
                element.textContent = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target;
            }
        };

        updateCounter();
    }
};

// ========== Typing Effect ==========
const TypingEffect = {
    init() {
        const elements = document.querySelectorAll('[data-typing]');

        elements.forEach(element => {
            const text = element.getAttribute('data-typing') || element.textContent;
            const speed = parseInt(element.getAttribute('data-typing-speed')) || 100;

            element.textContent = '';
            this.typeText(element, text, speed);
        });
    },

    typeText(element, text, speed, index = 0) {
        if (index < text.length) {
            element.textContent += text.charAt(index);
            setTimeout(() => this.typeText(element, text, speed, index + 1), speed);
        }
    }
};

// ========== Parallax Effect ==========
const ParallaxEffect = {
    init() {
        const parallaxElements = document.querySelectorAll('[data-parallax]');

        if (parallaxElements.length === 0) return;

        window.addEventListener('scroll', () => {
            parallaxElements.forEach(element => {
                const speed = parseFloat(element.getAttribute('data-parallax')) || 0.5;
                const yPos = -(window.pageYOffset * speed);
                element.style.transform = `translateY(${yPos}px)`;
            });
        });
    }
};

// ========== Scroll Reveal Animation ==========
const ScrollReveal = {
    init() {
        const elements = document.querySelectorAll('[data-scroll-reveal]');

        if (elements.length === 0) return;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        elements.forEach(element => {
            element.classList.add('scroll-reveal');
            observer.observe(element);
        });
    }
};

// ========== Tilt Effect on Cards ==========
const TiltEffect = {
    init() {
        const cards = document.querySelectorAll('.service-card, .feature-card');

        cards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                this.handleTilt(e, card);
            });

            card.addEventListener('mouseleave', () => {
                this.resetTilt(card);
            });
        });
    },

    handleTilt(e, card) {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    },

    resetTilt(card) {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
    }
};

// ========== Floating Animation for Hero Icons ==========
const FloatingIcons = {
    init() {
        const icons = document.querySelectorAll('.floating-icon');

        icons.forEach((icon, index) => {
            // Add random delay and duration for more organic movement
            const delay = Math.random() * 2;
            const duration = 3 + Math.random() * 2;

            icon.style.animationDelay = `${delay}s`;
            icon.style.animationDuration = `${duration}s`;
        });
    }
};

// ========== Text Animation on Scroll ==========
const TextAnimation = {
    init() {
        const textElements = document.querySelectorAll('.animate-text');

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const text = entry.target.textContent;
                    entry.target.textContent = '';
                    this.animateText(entry.target, text);
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.5
        });

        textElements.forEach(element => observer.observe(element));
    },

    animateText(element, text) {
        const chars = text.split('');
        element.textContent = '';

        chars.forEach((char, index) => {
            const span = document.createElement('span');
            span.textContent = char;
            span.style.opacity = '0';
            span.style.display = 'inline-block';
            span.style.animation = `fadeInChar 0.5s ease ${index * 0.03}s forwards`;
            element.appendChild(span);
        });
    }
};

// ========== Ripple Effect on Buttons ==========
const RippleEffect = {
    init() {
        const buttons = document.querySelectorAll('.btn, .filter-btn');

        buttons.forEach(button => {
            button.addEventListener('click', (e) => {
                this.createRipple(e, button);
            });
        });
    },

    createRipple(e, button) {
        const ripple = document.createElement('span');
        const rect = button.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;

        ripple.style.width = ripple.style.height = `${size}px`;
        ripple.style.left = `${x}px`;
        ripple.style.top = `${y}px`;
        ripple.classList.add('ripple');

        button.style.position = 'relative';
        button.style.overflow = 'hidden';
        button.appendChild(ripple);

        setTimeout(() => ripple.remove(), 600);
    }
};

// Add ripple CSS dynamically
const rippleCSS = `
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: ripple-animation 0.6s ease-out;
        pointer-events: none;
    }

    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }

    @keyframes fadeInChar {
        to {
            opacity: 1;
            transform: translateY(0);
        }
        from {
            opacity: 0;
            transform: translateY(20px);
        }
    }

    .scroll-reveal {
        opacity: 0;
        transform: translateY(50px);
        transition: opacity 0.6s ease, transform 0.6s ease;
    }

    .scroll-reveal.revealed {
        opacity: 1;
        transform: translateY(0);
    }
`;

// Inject CSS
const style = document.createElement('style');
style.textContent = rippleCSS;
document.head.appendChild(style);

// ========== Magnetic Cursor Effect ==========
const MagneticCursor = {
    enabled: false, // Set to true to enable

    init() {
        if (!this.enabled) return;

        const magneticElements = document.querySelectorAll('.btn-primary, .social-link');

        magneticElements.forEach(element => {
            element.addEventListener('mousemove', (e) => {
                this.handleMagnet(e, element);
            });

            element.addEventListener('mouseleave', () => {
                this.resetMagnet(element);
            });
        });
    },

    handleMagnet(e, element) {
        const rect = element.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        element.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
    },

    resetMagnet(element) {
        element.style.transform = 'translate(0, 0)';
    }
};

// ========== Loading Progress Bar ==========
const LoadingProgress = {
    init() {
        const progressBar = document.createElement('div');
        progressBar.id = 'loading-progress';
        progressBar.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 0;
            height: 3px;
            background: linear-gradient(90deg, #00b4d8, #0077b6);
            z-index: 9999;
            transition: width 0.3s ease;
        `;
        document.body.appendChild(progressBar);

        let progress = 0;
        const interval = setInterval(() => {
            progress += Math.random() * 30;
            if (progress > 90) progress = 90;
            progressBar.style.width = `${progress}%`;
        }, 200);

        window.addEventListener('load', () => {
            clearInterval(interval);
            progressBar.style.width = '100%';
            setTimeout(() => {
                progressBar.style.opacity = '0';
                setTimeout(() => progressBar.remove(), 300);
            }, 500);
        });
    }
};

// ========== Image Lazy Load with Fade Effect ==========
const LazyLoadImages = {
    init() {
        const images = document.querySelectorAll('img[data-src]');

        if (images.length === 0) return;

        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.add('fade-in');
                    imageObserver.unobserve(img);
                }
            });
        });

        images.forEach(img => imageObserver.observe(img));
    }
};

// ========== Mouse Trail Effect (Optional) ==========
const MouseTrail = {
    enabled: false, // Set to true to enable

    init() {
        if (!this.enabled) return;

        document.addEventListener('mousemove', (e) => {
            this.createTrail(e.clientX, e.clientY);
        });
    },

    createTrail(x, y) {
        const trail = document.createElement('div');
        trail.className = 'mouse-trail';
        trail.style.left = `${x}px`;
        trail.style.top = `${y}px`;
        document.body.appendChild(trail);

        setTimeout(() => trail.remove(), 500);
    }
};

// Add mouse trail CSS if enabled
if (MouseTrail.enabled) {
    const trailCSS = `
        .mouse-trail {
            position: fixed;
            width: 10px;
            height: 10px;
            background: rgba(0, 180, 216, 0.5);
            border-radius: 50%;
            pointer-events: none;
            animation: trail-fade 0.5s ease-out;
            z-index: 9998;
        }

        @keyframes trail-fade {
            to {
                transform: scale(0);
                opacity: 0;
            }
        }
    `;

    const trailStyle = document.createElement('style');
    trailStyle.textContent = trailCSS;
    document.head.appendChild(trailStyle);
}

// ========== Initialize All Animations ==========
document.addEventListener('DOMContentLoaded', function() {
    // Core animations
    CounterAnimation.init();
    FloatingIcons.init();
    ScrollReveal.init();
    RippleEffect.init();

    // Optional animations
    // TypingEffect.init();
    // ParallaxEffect.init();
    // TiltEffect.init();
    // TextAnimation.init();
    // MagneticCursor.init();
    // MouseTrail.init();
    // LoadingProgress.init();
    // LazyLoadImages.init();

    console.log('%cAnimations initialized', 'color: #00b4d8; font-weight: bold;');
});

// ========== Performance Monitoring ==========
const PerformanceMonitor = {
    init() {
        if (!window.performance) return;

        window.addEventListener('load', () => {
            setTimeout(() => {
                const perfData = window.performance.timing;
                const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
                const connectTime = perfData.responseEnd - perfData.requestStart;
                const renderTime = perfData.domComplete - perfData.domLoading;

                console.log('%cPerformance Metrics:', 'color: #0077b6; font-weight: bold;');
                console.log(`Page Load Time: ${pageLoadTime}ms`);
                console.log(`Server Connect Time: ${connectTime}ms`);
                console.log(`DOM Render Time: ${renderTime}ms`);
            }, 0);
        });
    }
};

// Enable performance monitoring in development
if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
    PerformanceMonitor.init();
}

// ========== Export for use in other modules ==========
window.Animations = {
    CounterAnimation,
    TypingEffect,
    ParallaxEffect,
    ScrollReveal,
    TiltEffect,
    FloatingIcons,
    RippleEffect,
    MagneticCursor,
    MouseTrail,
    LoadingProgress,
    LazyLoadImages
};
