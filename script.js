// Register GSAP ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// 1. Initialize Lenis Smooth Scrolling
const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Apple-like easing
    smooth: true
});

function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

// Connect Lenis to GSAP ScrollTrigger
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((time)=>{
  lenis.raf(time * 1000);
});
gsap.ticker.lagSmoothing(0, 0);

// 2. Animations

// Initial Hero Fade-in
gsap.from(".fade-up", {
    y: 50,
    opacity: 0,
    duration: 1.5,
    ease: "power4.out",
    delay: 0.2
});

// Slide-in for Section Titles
gsap.utils.toArray('.slide-in').forEach(element => {
    gsap.from(element, {
        scrollTrigger: {
            trigger: element,
            start: "top 85%", // Triggers when the top of the element hits 85% down the viewport
        },
        y: 40,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
    });
});

// Staggered Cards in CS Section
gsap.from(".stagger-card", {
    scrollTrigger: {
        trigger: ".cards-grid",
        start: "top 80%",
    },
    y: 60,
    opacity: 0,
    duration: 0.8,
    stagger: 0.2, // Adds a delay between each card animating in
    ease: "back.out(1.2)"
});

// Staggered Elements in Music Section
gsap.from(".stagger-music", {
    scrollTrigger: {
        trigger: ".music-content",
        start: "top 75%",
    },
    x: -40,
    opacity: 0,
    duration: 1,
    stagger: 0.3,
    ease: "power3.out"
});

// Subtle Parallax effect on the Music background
gsap.to(".parallax-bg", {
    scrollTrigger: {
        trigger: ".music-section",
        start: "top bottom",
        end: "bottom top",
        scrub: true // Links the animation directly to the scrollbar
    },
    y: 100, 
    ease: "none"
});