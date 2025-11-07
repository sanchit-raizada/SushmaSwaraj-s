export function initHeaderNavigation() {
    const navItems = [
        { label: "Home", link: "/", alt: "Go to homepage" },
        {
            label: "About Institute",
            dropdown: [
                { label: "History", link: "/about/history", alt: "Learn our history" },
                { label: "Mission", link: "/about/mission", alt: "Read our mission" },
                { label: "Faculty", link: "/about/faculty", alt: "Meet our faculty" }
            ]
        },
        {
            label: "Training Programs",
            dropdown: [
                { label: "Courses", link: "/training/courses", alt: "Explore our courses" },
                { label: "Apply", link: "/training/apply", alt: "Apply for training" },
                { label: "Calendar", link: "/training/calendar", alt: "View training calendar" }
            ]
        },
        { label: "Institutional Cooperation", link: "/cooperation", alt: "Institutional Cooperation page" },
        { label: "Hall of Honor", link: "/honor", alt: "Hall of Honor page" },
        { label: "Newsletter", link: "/newsletter", alt: "View our newsletter" },
        { label: "RTI", link: "/rti", alt: "Right to Information" },
        {
            label: "Useful Links",
            dropdown: [
                { label: "Docs", link: "/links/docs", alt: "Important documents" },
                { label: "Portals", link: "/links/portals", alt: "Government portals" },
                { label: "Policies", link: "/links/policies", alt: "Policy information" }
            ]
        },
        { label: "Tenders", link: "/tenders", alt: "Tender notices" }
    ];

    const navList = document.getElementById("nav-items");
    const mobileMenu = document.getElementById("mobile-menu");

    // Clear existing content
    if (navList) navList.innerHTML = '';
    if (mobileMenu) mobileMenu.innerHTML = '';

    // Desktop nav
    navItems.forEach(item => {
        if (navList) {
            const li = document.createElement("li");

            if (item.dropdown) {
                li.className = "relative group";
                li.innerHTML = `
          <div class="flex items-center gap-1 cursor-pointer py-2">
            <span class="text-xs md:text-lg hover:text-blue-200 transition-colors">${item.label}</span>
            <i class="fa-solid fa-chevron-down text-xs transition-transform duration-300 group-hover:rotate-180"></i>
          </div>
          <div class="absolute left-0 top-full hidden group-hover:block bg-white shadow-lg rounded-lg border min-w-48 z-50 py-2">
            ${item.dropdown.map(sub => `
              <a href="${sub.link}" alt="${sub.alt}" class="block px-4 py-2 text-gray-800 hover:bg-blue-50 border-b last:border-b-0 transition-colors">
                ${sub.label}
              </a>
            `).join('')}
          </div>
        `;
            } else {
                li.innerHTML = `
          <a href="${item.link}" alt="${item.alt}" class="text-xs md:text-lg hover:text-blue-200 py-2 block transition-colors">
            ${item.label}
          </a>
        `;
            }

            navList.appendChild(li);
        }
    });

    // Mobile nav
    navItems.forEach(item => {
        if (mobileMenu) {
            const div = document.createElement("div");

            if (item.dropdown) {
                div.innerHTML = `
          <details class="border-b border-blue-700">
            <summary class="flex justify-between items-center py-3 px-4 cursor-pointer hover:bg-blue-800 transition-colors">
              <span class="text-white font-medium">${item.label}</span>
              <i class="fa-solid fa-chevron-down text-white text-sm transition-transform"></i>
            </summary>
            <div class="bg-blue-750">
              ${item.dropdown.map(sub => `
                <a href="${sub.link}" alt="${sub.alt}" class="block py-3 px-6 text-blue-100 hover:bg-blue-700 border-b border-blue-600 last:border-b-0 transition-colors">
                  ${sub.label}
                </a>
              `).join('')}
            </div>
          </details>
        `;
            } else {
                div.innerHTML = `
          <a href="${item.link}" alt="${sub.alt}" class="block py-4 px-4 text-white hover:bg-blue-800 border-b border-blue-700 transition-colors">
            ${item.label}
          </a>
        `;
            }

            mobileMenu.appendChild(div);
        }
    });
}

export function initScrollBehaviour() {
    const header = document.getElementById('header');
    const secondaryNav = document.querySelector('.secondary-nav');
    const image_logo = document.querySelector('.image_logo');

    if (!header || !secondaryNav || !image_logo) {
        console.error('Header elements not found for scroll behavior');
        return;
    }

    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            secondaryNav.style.transform = 'translateY(-90%)';
            secondaryNav.style.opacity = '0';
            header.classList.add('h-16', 'shadow-lg');
            header.classList.remove('h-20');
            image_logo.style.height = "50px";
        } else {
            secondaryNav.style.transform = 'translateY(0)';
            secondaryNav.style.opacity = '1';
            header.classList.remove('h-16', 'shadow-lg');
            header.classList.add('h-20');
            image_logo.style.height = "";
        }
    });
}