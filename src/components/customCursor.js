import gsap from "gsap/src";

export function initFastBlueCursor() {
  const cursor = document.getElementById('custom-cursor');
  const cursorCore = cursor.querySelector('.cursor-core');
  const cursorRing = cursor.querySelector('.cursor-ring');

  // Check if device is mobile/tablet
  const isMobileDevice = () => {
    return window.innerWidth <= 768 || 
           'ontouchstart' in window || 
           navigator.maxTouchPoints > 0;
  };

  // If mobile device, hide cursor and return early
  if (isMobileDevice()) {
    cursor.style.display = 'none';
    return;
  }

  let mouseX = 0;
  let mouseY = 0;

  // Fast mouse tracking
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    // Instant core movement
    gsap.set(cursorCore, {
      x: mouseX,
      y: mouseY
    });
  });

  // Smooth ring follow with GSAP
  gsap.ticker.add(() => {
    gsap.set(cursorRing, {
      x: mouseX,
      y: mouseY
    });
  });

  // Hover on ALL interactive elements
  const allElements = document.querySelectorAll('*');

  allElements.forEach(element => {
    if (element.style.cursor === 'pointer' ||
      element.tagName === 'A' ||
      element.tagName === 'BUTTON' ||
      element.tagName === 'INPUT' ||
      element.tagName === 'SELECT' ||
      element.hasAttribute('onclick') ||
      element.classList.contains('clickable')) {

      element.addEventListener('mouseenter', () => {
        cursorRing.classList.add('cursor-hover');
      });

      element.addEventListener('mouseleave', () => {
        cursorRing.classList.remove('cursor-hover');
      });
    }
  });

  // Click effect everywhere
  document.addEventListener('mousedown', (e) => {
    cursorRing.classList.add('cursor-click');

    // Ripple effect at click position
    createRipple(e.clientX, e.clientY);
  });

  document.addEventListener('mouseup', () => {
    cursorRing.classList.remove('cursor-click');
  });

  // Hide on leave
  document.addEventListener('mouseleave', () => {
    cursor.classList.add('hidden');
  });

  document.addEventListener('mouseenter', () => {
    cursor.classList.remove('hidden');
  });


  function createRipple(x, y) {
    const ripple = document.createElement('div');
    ripple.style.cssText = `
      position: fixed;
      width: 20px;
      height: 20px;
      background: rgba(59, 130, 246, 0.5);
      border-radius: 50%;
      pointer-events: none;
      z-index: 9998;
      left: ${x}px;
      top: ${y}px;
      transform: translate(-50%, -50%);
    `;

    document.body.appendChild(ripple);

    gsap.to(ripple, {
      width: 100,
      height: 100,
      opacity: 0,
      duration: 0.5,
      ease: "power2.out",
      onComplete: () => {
        document.body.removeChild(ripple);
      }
    });
  }

  // Handle window resize
  window.addEventListener('resize', () => {
    if (isMobileDevice()) {
      cursor.style.display = 'none';
    } else {
      cursor.style.display = 'block';
    }
  });
}