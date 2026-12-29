// Header Typewriter Animation
if (document.querySelector("#header-typewriter")) {
    const headerTypewriter = new Typewriter("#header-typewriter", {
        loop: true,
        delay: 60,
        deleteSpeed: 30
    });

    headerTypewriter
        .typeString("Welcome to Our Campus!")
        .pauseFor(1500)
        .deleteAll()
        .typeString("Fresh Food Every Day!")
        .pauseFor(1500)
        .deleteAll()
        .typeString("Order Your Favourite Food!")
        .pauseFor(1500)
        .deleteAll()
        .start();
}

// Header Particles Animation
if (document.getElementById("header-particles")) {
    particlesJS("header-particles", {
        particles: {
            number: { value: 35 },
            color: { value:   "#00FFFF" },
            shape: { type: "circle" },
            opacity: { value: 0.5 },
            size: { value: 3, random: true },
            line_linked: {
                enable: true,
                distance: 120,
                color: "#44f7f1",
                opacity: 0.3,
                width: 1
            },
            move: {
                enable: true,
                speed: 1.5
            }
        },
        interactivity: {
            events: {
                onhover: { enable: true, mode: "grab" },
                onclick: { enable: true, mode: "push" }
            }
        },
        retina_detect: true
    });
}

// Vanilla Tilt Animation for Food Cards

function applyFoodCardTilt() {

    const foodCards = document.querySelectorAll("#foodList > *");

    foodCards.forEach(card => {

        if (!card.vanillaTilt) {

            VanillaTilt.init(card, {
                max: 12,
                speed: 400,
                glare: true,
                "max-glare": 0.3,
                scale: 1.03
            });

        }

    });

}

// Vanilla Tilt Animation for Food Cards

function applyFoodCardTilt() {

    // Check whether Vanilla Tilt library is loaded
    if (typeof VanillaTilt === "undefined") {
        console.log("Vanilla Tilt library is not loaded.");
        return;
    }

    const foodCards = document.querySelectorAll("#foodList > *");

    foodCards.forEach(card => {

        if (!card.vanillaTilt) {

            VanillaTilt.init(card, {
                max: 12,
                speed: 400,
                glare: true,
                "max-glare": 0.3,
                scale: 1.03
            });

        }

    });

}

// Apply animation after page loads
window.addEventListener("load", function () {

    applyFoodCardTilt();

    const foodList = document.getElementById("foodList");

    if (foodList) {

        const foodObserver = new MutationObserver(function () {
            applyFoodCardTilt();
        });

        foodObserver.observe(foodList, {
            childList: true
        });

    }

});