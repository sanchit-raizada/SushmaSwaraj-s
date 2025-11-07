export function initMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    if (!mobileMenuBtn || !mobileMenu) {
        console.error('Mobile menu elements not found');
        return;
    }

    // Toggle mobile menu
    mobileMenuBtn.addEventListener('click', function () {
        console.log('Mobile menu button clicked');

        // Toggle hidden class
        mobileMenu.classList.toggle('hidden');

        // Change icon
        const icon = mobileMenuBtn.querySelector('i');
        if (icon) {
            if (mobileMenu.classList.contains('hidden')) {
                icon.className = 'fa-solid fa-bars';
            } else {
                icon.className = 'fa-solid fa-xmark';
            }
        }
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', function (event) {
        if (!mobileMenu.contains(event.target) && !mobileMenuBtn.contains(event.target)) {
            mobileMenu.classList.add('hidden');
            const icon = mobileMenuBtn.querySelector('i');
            if (icon) {
                icon.className = 'fa-solid fa-bars';
            }
        }
    });

    // Handle dropdowns in mobile menu
    mobileMenu.addEventListener('click', function (event) {
        if (event.target.tagName === 'SUMMARY') {
            const details = event.target.parentElement;
            const icon = event.target.querySelector('i');

            if (icon) {
                if (details.open) {
                    icon.className = 'fa-solid fa-chevron-down text-white text-sm';
                } else {
                    icon.className = 'fa-solid fa-chevron-up text-white text-sm';
                }
            }
        }
    });
}