import './index.css';
import '@picocss/pico/css/pico.min.css'
import 'lenis/dist/lenis.css'
import {gsap} from 'gsap';
import Lenis from 'lenis'
import {ScrollTrigger} from "gsap/ScrollTrigger";
import {MyElement} from './my-element';

gsap.registerPlugin(ScrollTrigger);
customElements.define('my-element', MyElement);

const lenis = new Lenis();

function raf(time: number) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}

requestAnimationFrame(raf);

lenis.on('scroll', ScrollTrigger.update);

// Add Lenis's requestAnimationFrame (raf) method to GSAP's ticker
// This ensures Lenis's smooth scroll animation updates on each GSAP tick
gsap.ticker.add((time) => {
    lenis.raf(time * 1000); // Convert time from seconds to milliseconds
});

// Disable lag smoothing in GSAP to prevent any delay in scroll animations
gsap.ticker.lagSmoothing(0);

gsap.timeline({
    scrollTrigger: {
        trigger: ".hero",
        start: "+=200",
        end: "+=700",
        scrub: true,
        markers: true
    }
})

    .to(".hero-shaker", {
        scale: 2,
        duration: 1.5,
        transform: "translate(-50%, -50%)",
        top: "50%",
        ease: "power2.inOut"
    })
    .to(".hero-texts", {
        opacity: 0,
        y: -50,
        duration: 1.5,
        ease: "power2.out"
    }, "<")
    .to(".hero-overlay", {
        maskSize: "10000px",
        duration: 3,
        ease: "power3.inOut",
    }, 0.2)
    .to(".hero-overlay", {
        mask: "none",
    })
    .to(".hero-overlay", {
        background: "#ff1e75",
        duration: 3,
        ease: "power3.inOut",
    })
    .to(".hero-shaker-keywords", {
        height: "30px",
        duration: 3,
    }, "<")