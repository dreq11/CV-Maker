// 1. grab the html element from the screen
const sideMenu = document.getElementById("slide-menu");
const menuToggleBtn = document.getElementById("menu-toggle");
const closeBtn = document.getElementById("close-btn");

//2. when the 3-lines button is clicked , slide the menu in 
menuToggleBtn.addEventListener("click", function(){
    sideMenu.classList.add("active");
});

// 3. when the button is clicked , slide the menu out 
closeBtn.addEventListener("click", function(){
    sideMenu.classList.remove("active");
});

// search bar function
const searchBar = document.getElementById("search-bar"); // 1.grabbing the seach bar and all the cards
const cards = document.querySelectorAll(".card");

//2. listen: run this everytime the user types
searchBar.addEventListener("input", function(){
    //what the user types in low case
    const typed = searchBar.value.toLowerCase();
    // 3. do chehck each card one by one 
    cards.forEach(function(card){
        // all the text insnide this card , in lower case
        const cardText = card.textContent.toLowerCase();

    if (cardText.includes(typed)) {
        card.style.display = "flex"; // match --> show
    } else {
        card.style.display = "none"; // mismatch --> dontshow
    }
    });
});

// ---- curved infinite carousel ----
const ring = document.getElementById("ring");
const scene = document.querySelector(".scene");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

// copy the 3 cards until there are 9, so the loop never runs out
const originals = Array.from(ring.children);
const TOTAL = 9;
for (let i = originals.length; i < TOTAL; i++) {
    ring.appendChild(originals[i % originals.length].cloneNode(true));
}
const slides = Array.from(ring.children);

let current = 0;           // keeps counting up or down forever
const CURVE = 32;          // how much the outer cards turn inward (degrees)
const VISIBLE = 2;         // cards shown on each side of the middle one

function update() {
    const cardW = slides[0].offsetWidth;
    const spacing = cardW * 0.99;

    slides.forEach(function (slide, i) {
        // how far this card is from the middle, wrapped so it loops (-4 ... 4)
        let offset = ((i - current) % TOTAL + TOTAL) % TOTAL;
        if (offset > TOTAL / 2) offset -= TOTAL;

        const x = offset * spacing;
        const angle = -offset * CURVE;                 // outer edge comes toward you
        const shown = Math.abs(offset) <= VISIBLE;
        const fade = Math.abs(offset) === VISIBLE ? 0.5 : 1;

        slide.style.transform =
            "translate(-50%, -50%) translateX(" + x + "px) rotateY(" + angle + "deg)";
        slide.style.opacity = shown ? fade : 0;
        slide.style.pointerEvents = shown ? "auto" : "none";
        slide.style.zIndex = 10 - Math.abs(offset);
        slide.dataset.offset = offset;
    });
}

nextBtn.addEventListener("click", function () { current++; update(); });
prevBtn.addEventListener("click", function () { current--; update(); });

// clicking a side card brings it to the middle instead of opening it
slides.forEach(function (slide) {
    slide.addEventListener("click", function (e) {
        const offset = Number(slide.dataset.offset);
        if (offset !== 0) {
            e.preventDefault();
            current += offset;
            update();
        }
    });
});

window.addEventListener("resize", update);
update();

// ---- auto-move ----
let timer = null;

function startAuto() {
    stopAuto();                                   // never run two timers at once
    timer = setInterval(function () {
        current++;
        update();
    }, 1500);                                     // 1500 = 1.5 seconds
}

function stopAuto() {
    clearInterval(timer);
}

// pause while the mouse is over the carousel, resume when it leaves
const carouselBox = document.querySelector(".carousel");
carouselBox.addEventListener("mouseenter", stopAuto);
carouselBox.addEventListener("mouseleave", startAuto);

// after pressing an arrow, restart the 3 seconds so it doesn't jump right away
nextBtn.addEventListener("click", startAuto);
prevBtn.addEventListener("click", startAuto);

// don't auto-move for people who turned off animations in their system
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    startAuto();
}
