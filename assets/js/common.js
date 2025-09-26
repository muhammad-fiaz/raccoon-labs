// Common JavaScript functionality for Raccoon Labs website

// Load Lucide icons
(function() {
    const script = document.createElement('script');
    script.src = 'https://unpkg.com/lucide@latest/dist/umd/lucide.js';
    script.onload = function() {
        if (typeof lucide !== 'undefined') {
            lucide.createIcons();
        }
    };
    document.head.appendChild(script);
})();

// Mobile menu toggle functionality
function initMobileMenu() {
    const menuButton = document.querySelector('button[aria-expanded]');
    const mobileMenu = document.getElementById('mobile-menu');

    if (menuButton && mobileMenu) {
        menuButton.addEventListener('click', () => {
            const expanded = menuButton.getAttribute('aria-expanded') === 'true';
            menuButton.setAttribute('aria-expanded', !expanded);
            mobileMenu.classList.toggle('hidden');
        });
    }
}

// GSAP animations initialization
function initGSAPAnimations() {
    if (typeof gsap !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);
    }
}

// Model search functionality
function initModelSearch() {
    const searchInput = document.getElementById('model-search');
    const modelCards = document.querySelectorAll('.model-card');

    if (searchInput && modelCards.length > 0) {
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();

            modelCards.forEach(card => {
                const title = card.querySelector('h3').textContent.toLowerCase();
                const description = card.querySelector('p').textContent.toLowerCase();

                if (title.includes(searchTerm) || description.includes(searchTerm)) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    }
}

// Form validation
function initFormValidation() {
    const forms = document.querySelectorAll('form');

    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();

            // Basic validation
            const requiredFields = form.querySelectorAll('[required]');
            let isValid = true;

            requiredFields.forEach(field => {
                if (!field.value.trim()) {
                    field.classList.add('border-red-500');
                    isValid = false;
                } else {
                    field.classList.remove('border-red-500');
                }
            });

            if (isValid) {
                alert('Thank you for your message! We\'ll get back to you soon.');
                form.reset();
            }
        });
    });
}

// Desktop dropdown functionality
function initDesktopDropdowns() {
    const dropdowns = document.querySelectorAll('.relative.group');

    dropdowns.forEach(dropdown => {
        const button = dropdown.querySelector('button');
        const menu = dropdown.querySelector('div.absolute');

        if (button && menu) {
            let timeoutId;

            // Show dropdown on hover
            dropdown.addEventListener('mouseenter', () => {
                clearTimeout(timeoutId);
                menu.classList.remove('opacity-0', 'invisible');
                menu.classList.add('opacity-100', 'visible');
            });

            // Hide dropdown on mouse leave with delay
            dropdown.addEventListener('mouseleave', () => {
                timeoutId = setTimeout(() => {
                    menu.classList.add('opacity-0', 'invisible');
                    menu.classList.remove('opacity-100', 'visible');
                }, 150);
            });

            // Keep dropdown visible when hovering over menu
            menu.addEventListener('mouseenter', () => {
                clearTimeout(timeoutId);
            });

            menu.addEventListener('mouseleave', () => {
                timeoutId = setTimeout(() => {
                    menu.classList.add('opacity-0', 'invisible');
                    menu.classList.remove('opacity-100', 'visible');
                }, 150);
            });

            // Click outside to hide dropdown
            document.addEventListener('click', (event) => {
                if (!dropdown.contains(event.target)) {
                    clearTimeout(timeoutId);
                    menu.classList.add('opacity-0', 'invisible');
                    menu.classList.remove('opacity-100', 'visible');
                }
            });

            // Handle button clicks for mobile/touch devices
            button.addEventListener('click', (event) => {
                event.stopPropagation();
                const isVisible = menu.classList.contains('visible');

                // Close other dropdowns first
                document.querySelectorAll('.relative.group div.absolute').forEach(otherMenu => {
                    if (otherMenu !== menu) {
                        otherMenu.classList.add('opacity-0', 'invisible');
                        otherMenu.classList.remove('opacity-100', 'visible');
                    }
                });

                if (isVisible) {
                    menu.classList.add('opacity-0', 'invisible');
                    menu.classList.remove('opacity-100', 'visible');
                } else {
                    clearTimeout(timeoutId);
                    menu.classList.remove('opacity-0', 'invisible');
                    menu.classList.add('opacity-100', 'visible');
                }
            });
        }
    });
}

// Initialize all common functionality when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initMobileMenu();
    initGSAPAnimations();
    initModelSearch();
    initFormValidation();
    initFAQDropdowns();
    initDesktopDropdowns();
});