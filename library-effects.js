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

const headerParticles = document.getElementById("header-particles");

if (headerParticles && typeof particlesJS !== "undefined") {

    particlesJS("header-particles", {

        particles: {
            number: {
                value: 60,
                density: {
                    enable: true,
                    value_area: 400
                }
            },

            color: {
                value: "#20f5f5"
            },

            shape: {
                type: "circle"
            },

            opacity: {
                value: 0.7
            },

            size: {
                value: 3,
                random: true
            },

            line_linked: {
                enable: true,
                distance: 120,
                color: "#4ff5ef",
                opacity: 0.6,
                width: 1
            },

            move: {
                enable: true,
                speed: 1.5,
                direction: "none",
                random: false,
                straight: false,
                out_mode: "out"
            }
        },

        interactivity: {
            detect_on: "canvas",

            events: {
                onhover: {
                    enable: true,
                    mode: "grab"
                },

                onclick: {
                    enable: true,
                    mode: "push"
                },

                resize: true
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