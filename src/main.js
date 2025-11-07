import './main.scss';
import "@fortawesome/fontawesome-free/css/all.min.css";

import { gsap } from 'gsap';

import { initHeaderNavigation, initScrollBehaviour } from './components/header';
import { initSearchButton } from './components/search';
import { initSocialButton } from './components/social';
import { initSwiperComponent } from './components/swiper';
import { initFastBlueCursor } from './components/customCursor';
import { initMarqueeTag } from './components/marquee';
import { initFontIncrease } from './components/fontsize';
import { initMobileMenu } from './components/mobile-menu';



// Single unified loader function
function initPreloader() {
  const preloader = document.getElementById("preloader");
  
  // Ensure preloader is visible initially
  gsap.set(preloader, { 
    display: "flex", 
    opacity: 1, 
    y: 0 
  });

  window.addEventListener("load", () => {
    setTimeout(() => {
      // Smooth upward animation with fade out
      gsap.to(preloader, {
        y: "-100%",
        opacity: 0,
        duration: 1,
        ease: "power2.inOut",
        onComplete: () => {
          preloader.style.display = "none";
        }
      });
    }, 1000); // Reduced from 2000ms to 1000ms for better UX
  });
}

document.addEventListener("DOMContentLoaded", () => {
  // Initialize preloader first
  initPreloader();

  // Initialize other components
  initSearchButton();
  initHeaderNavigation();
  initSocialButton();
  initScrollBehaviour();
  initSwiperComponent();
  initFastBlueCursor();
  initMarqueeTag();
  initFontIncrease()
  initMobileMenu()



  // Video play/pause functionality
  document.querySelectorAll(".play-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const video = btn.previousElementSibling;
      if (video.paused) {
        video.play();
        btn.querySelector("i").classList.replace("fa-play", "fa-pause");
      } else {
        video.pause();
        btn.querySelector("i").classList.replace("fa-pause", "fa-play");
      }
    });
  });
});
