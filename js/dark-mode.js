/* ========================================
   Dark Mode Toggle Functionality
   ======================================== */

'use strict';

// ========== Dark Mode Manager ==========
const DarkMode = {
    // Configuration
    config: {
        storageKey: 'easytech-theme',
        darkClass: 'dark-mode',
        toggleBtnId: 'themeToggle',
        transitionDuration: 300
    },

    // Initialize dark mode
    init() {
        this.toggleBtn = document.getElementById(this.config.toggleBtnId);

        if (!this.toggleBtn) {
            console.warn('Theme toggle button not found');
            return;
        }

        // Load saved theme preference
        this.loadTheme();

        // Add event listener
        this.toggleBtn.addEventListener('click', () => this.toggle());

        // Listen for system theme changes
        this.listenToSystemTheme();

        // Update icon on init
        this.updateIcon();
    },

    // Load theme from localStorage
    loadTheme() {
        const savedTheme = localStorage.getItem(this.config.storageKey);

        if (savedTheme === 'dark') {
            this.enableDarkMode(false);
        } else if (savedTheme === 'light') {
            this.disableDarkMode(false);
        } else {
            // Check system preference
            if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
                this.enableDarkMode(false);
            }
        }
    },

    // Toggle dark mode
    toggle() {
        if (document.body.classList.contains(this.config.darkClass)) {
            this.disableDarkMode();
        } else {
            this.enableDarkMode();
        }
    },

    // Enable dark mode
    enableDarkMode(animate = true) {
        if (animate) {
            this.addTransition();
        }

        document.body.classList.add(this.config.darkClass);
        localStorage.setItem(this.config.storageKey, 'dark');
        this.updateIcon();

        // Emit custom event
        document.dispatchEvent(new CustomEvent('themeChanged', { detail: { theme: 'dark' } }));

        if (animate) {
            setTimeout(() => this.removeTransition(), this.config.transitionDuration);
        }
    },

    // Disable dark mode
    disableDarkMode(animate = true) {
        if (animate) {
            this.addTransition();
        }

        document.body.classList.remove(this.config.darkClass);
        localStorage.setItem(this.config.storageKey, 'light');
        this.updateIcon();

        // Emit custom event
        document.dispatchEvent(new CustomEvent('themeChanged', { detail: { theme: 'light' } }));

        if (animate) {
            setTimeout(() => this.removeTransition(), this.config.transitionDuration);
        }
    },

    // Update toggle button icon
    updateIcon() {
        const icon = this.toggleBtn.querySelector('i');

        if (!icon) return;

        if (document.body.classList.contains(this.config.darkClass)) {
            icon.className = 'bi bi-sun-fill';
            this.toggleBtn.setAttribute('aria-label', 'تبديل للوضع النهاري');
        } else {
            icon.className = 'bi bi-moon-stars-fill';
            this.toggleBtn.setAttribute('aria-label', 'تبديل للوضع الليلي');
        }
    },

    // Add smooth transition
    addTransition() {
        const css = document.createElement('style');
        css.type = 'text/css';
        css.id = 'theme-transition';
        css.appendChild(document.createTextNode(`
            * {
                transition: background-color ${this.config.transitionDuration}ms ease,
                            color ${this.config.transitionDuration}ms ease,
                            border-color ${this.config.transitionDuration}ms ease,
                            box-shadow ${this.config.transitionDuration}ms ease !important;
            }
        `));
        document.head.appendChild(css);
    },

    // Remove transition
    removeTransition() {
        const transition = document.getElementById('theme-transition');
        if (transition) {
            transition.remove();
        }
    },

    // Listen to system theme changes
    listenToSystemTheme() {
        if (window.matchMedia) {
            const darkModeMediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

            darkModeMediaQuery.addEventListener('change', (e) => {
                // Only apply if user hasn't set a preference
                const savedTheme = localStorage.getItem(this.config.storageKey);

                if (!savedTheme) {
                    if (e.matches) {
                        this.enableDarkMode();
                    } else {
                        this.disableDarkMode();
                    }
                }
            });
        }
    },

    // Get current theme
    getCurrentTheme() {
        return document.body.classList.contains(this.config.darkClass) ? 'dark' : 'light';
    },

    // Reset to system preference
    resetToSystem() {
        localStorage.removeItem(this.config.storageKey);

        if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
            this.enableDarkMode();
        } else {
            this.disableDarkMode();
        }
    }
};

// ========== Initialize on DOM Load ==========
document.addEventListener('DOMContentLoaded', function() {
    DarkMode.init();
});

// ========== Keyboard Shortcut (Ctrl/Cmd + Shift + D) ==========
document.addEventListener('keydown', function(e) {
    if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'D') {
        e.preventDefault();
        DarkMode.toggle();
    }
});

// ========== Listen for theme changes ==========
document.addEventListener('themeChanged', function(e) {
    console.log(`Theme changed to: ${e.detail.theme}`);

    // You can add additional actions here when theme changes
    // For example, update chart colors, reload components, etc.
});

// ========== Expose DarkMode to global scope (optional) ==========
window.DarkMode = DarkMode;

// ========== Auto Dark Mode (based on time) - Optional ==========
const AutoDarkMode = {
    enabled: false,
    startHour: 18, // 6 PM
    endHour: 6,    // 6 AM

    init() {
        if (!this.enabled) return;

        this.check();

        // Check every minute
        setInterval(() => this.check(), 60000);
    },

    check() {
        const currentHour = new Date().getHours();
        const shouldBeDark = currentHour >= this.startHour || currentHour < this.endHour;

        if (shouldBeDark && DarkMode.getCurrentTheme() === 'light') {
            DarkMode.enableDarkMode();
        } else if (!shouldBeDark && DarkMode.getCurrentTheme() === 'dark') {
            DarkMode.disableDarkMode();
        }
    },

    enable() {
        this.enabled = true;
        this.init();
    },

    disable() {
        this.enabled = false;
    }
};

// Uncomment to enable auto dark mode based on time
// AutoDarkMode.enable();

// ========== Debug Info ==========
console.log('%cDark Mode Module Loaded', 'color: #00b4d8; font-weight: bold;');
console.log('Current theme:', DarkMode.getCurrentTheme());
console.log('Keyboard shortcut: Ctrl/Cmd + Shift + D');
