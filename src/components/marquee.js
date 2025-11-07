import { gsap } from "gsap/src";


export function initMarqueeTag() {

    const marquee = document.querySelector("#marquee > div");
    const marqueeContainer = document.querySelector("#marquee");


    const tween = gsap.to(marquee, {
        xPercent: -50,
        ease: "none",
        duration: 20,
        repeat: -1,
    });

    //pause on hover
    marqueeContainer.addEventListener("mouseenter", () => {
        tween.pause();
        document.querySelectorAll(".marquee-img").forEach((img) => {
            img.classList.remove("grayscale");
        });
    });

    //resume on hoverout
    marqueeContainer.addEventListener("mouseleave", () => {
        tween.resume();
        document.querySelectorAll(".marquee-img").forEach((img) => {
            img.classList.add("grayscale");
        });
    });



}