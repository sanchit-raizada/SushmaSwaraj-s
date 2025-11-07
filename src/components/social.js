export function initSocialButton() {

    const socialToggleButton = document.querySelector('#social-toggle')
    const socialMobileDropdown = document.querySelector('#social-dropdown')

    function socialClickButton() {
        // Check if dropdown is currently hidden
        let isOpen = !socialMobileDropdown.classList.contains('hidden');

        console.log('Dropdown is open:', isOpen);

        if (isOpen) {
            // Close dropdown
            socialMobileDropdown.classList.add('hidden');
            socialMobileDropdown.style.display = 'none';
        }
        else {
            // Open dropdown
            socialMobileDropdown.classList.remove('hidden');
            socialMobileDropdown.style.display = 'flex';
        }
    }

    socialToggleButton.addEventListener('click', socialClickButton)

}