import Swiper from "swiper";
import 'swiper/css/bundle';

export function initSwiperComponent() {
    // ========== SWIPER SLIDER ==========
    const swiper = new Swiper('.mySwiper', {
        loop: true,
        slidesPerView: 1,
        effect: 'fade',
        fadeEffect: { crossFade: true },
        autoplay: {
            delay: 5000,
            disableOnInteraction: false
        },
        speed: 1000,
    });

    // ========== SLIDE CONTENT MANAGEMENT ==========
    const slideTitle = document.getElementById('slide-title');
    const slideDescription = document.getElementById('slide-description');

    function updateSlideContent(activeSlide) {
        const title = activeSlide.getAttribute('data-title');
        const description = activeSlide.getAttribute('data-description');
        
        if (slideTitle) slideTitle.textContent = title;
        if (slideDescription) slideDescription.textContent = description;
    }

    // ========== THUMBNAIL FUNCTIONALITY ==========
    const thumbs = document.querySelectorAll('.thumb');

    thumbs.forEach(thumb => {
        thumb.addEventListener('click', () => {
            const idx = Number(thumb.getAttribute('data-index'));
            swiper.slideToLoop(idx);
        });
    });

    // ========== MOUSE WHEEL NAVIGATION ==========
    let wheelTimeout;
    let isWheelHandled = false;

    document.addEventListener('wheel', (e) => {
        if (isWheelHandled) return;
        
        isWheelHandled = true;
        clearTimeout(wheelTimeout);

        if (e.deltaY > 0) {
            // Scroll down - go to next slide (RIGHT)
            swiper.slideNext();
        } else if (e.deltaY < 0) {
            // Scroll up - go to previous slide (LEFT)
            swiper.slidePrev();
        }

        wheelTimeout = setTimeout(() => {
            isWheelHandled = false;
        }, 800);
    });

    // ========== KEYBOARD NAVIGATION ==========
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') {
            // Right arrow - next slide (RIGHT)
            swiper.slideNext();
        } else if (e.key === 'ArrowLeft') {
            // Left arrow - previous slide (LEFT)
            swiper.slidePrev();
        }
    });

    // ========== SWIPER EVENTS ==========
    swiper.on('slideChangeTransitionEnd', function () {
        const activeIndex = swiper.realIndex;

        // Update thumbnails
        thumbs.forEach(thumb => {
            thumb.classList.remove('border-white', 'scale-110');
            thumb.classList.add('border-transparent');
        });

        const activeThumb = document.querySelector(`.thumb[data-index="${activeIndex}"]`);
        if (activeThumb) {
            activeThumb.classList.add('border-white', 'scale-110');
            activeThumb.classList.remove('border-transparent');
        }

        // Update slide content - ONLY ONCE when transition ends
        const activeSlide = document.querySelector('.swiper-slide-active');
        if (activeSlide) {
            updateSlideContent(activeSlide);
        }
    });

    // ========== INITIALIZATION ==========
    // Set initial active thumbnail
    if (thumbs.length > 0) {
        thumbs[0].classList.add('border-white', 'scale-110');
        thumbs[0].classList.remove('border-transparent');
    }

    // Set initial slide content - ONLY ONCE
    const initialSlide = document.querySelector('.swiper-slide-active');
    if (initialSlide) {
        updateSlideContent(initialSlide);
    }

    // ========== RESIZE HANDLER ==========
    window.addEventListener('resize', () => {
        // Close mobile menu on desktop
        if (window.innerWidth >= 768) {
            const mobileMenu = document.getElementById('mobile-menu');
            const mobileMenuIcon = document.querySelector('#mobile-menu-btn i');
            
            if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
                mobileMenu.classList.add('hidden');
                if (mobileMenuIcon) {
                    mobileMenuIcon.classList.remove("fa-times");
                    mobileMenuIcon.classList.add("fa-bars");
                }
            }
        }
    });
}