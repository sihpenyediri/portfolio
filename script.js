document.addEventListener("DOMContentLoaded", function(){

gsap.registerPlugin(ScrollTrigger);

// HERO ANIMATION
gsap.from(".hero-content h1", {
y:80,
opacity:0,
duration:1.4,
ease:"power3.out"
});

gsap.from(".hero-content p", {
y:40,
opacity:0,
delay:0.3,
duration:1.2
});

gsap.from(".btn-primary", {
y:40,
opacity:0,
delay:0.6,
duration:1.2
});

// PARALLAX HERO
gsap.to(".hero img", {
scale:1.2,
scrollTrigger:{
trigger:".hero",
start:"top top",
end:"bottom top",
scrub:true
}
});

// GALLERY REVEAL
gsap.from(".item",{
scrollTrigger:{
trigger:".gallery",
start:"top 80%"
},
y:80,
opacity:0,
stagger:0.2,
duration:1.2
});

});