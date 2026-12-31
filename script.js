
// ===================================
// NEW YEAR LETTER - JAVASCRIPT
// ===================================


// SCENE ELEMENTS
const scenes = document.querySelectorAll(".scene");


const envelope = document.getElementById("envelope");

const message = document.getElementById("letterMessage");
const signature = document.getElementById("signature");

const music = document.getElementById("bgMusic");


// SCENE TRANSITION FUNCTION
function changeScene(sceneNumber) {

    scenes.forEach(scene => {
        scene.classList.remove("active");
    });

    document.getElementById("scene" + sceneNumber)
        .classList.add("active");
}

// ===================================
// TURTLE SHELL INTERACTION
// ===================================

let turtleClicked = false;

function turtleReaction() {

    if (turtleClicked) return;

    turtleClicked = true;

    const shell = document.getElementById("turtleShell");
    const hint = document.querySelector(".turtle-hint");

    shell.classList.add("clicked");

    hint.textContent = "Your little turtle is ready!";

    // Wait for the turtle reaction
    setTimeout(() => {
        startJourney();
    }, 850);
}


// ===================================
// SCENE 1 - START JOURNEY
// ===================================

function startJourney() {

    // Start background music
    music.volume = 0.3;

    music.play().catch(error => {
        console.log("Music playback requires interaction.");
    });

    // Move to envelope scene
    setTimeout(() => {
        changeScene(2);
    }, 1000);
}

// ===================================
// SCENE 2 - OPEN ENVELOPE
// ===================================

function openLetter() {

    if (envelope.classList.contains("open")) {
        return;
    }

    envelope.classList.add("open");

    document.getElementById("hint").textContent =
        "Opening your letter...";

    setTimeout(() => {

        changeScene(3);

        typeLetter();

    }, 1300);
}


// ===================================
// SCENE 3 - TYPING LETTER
// ===================================

const letter = `As another year comes to an end, I just want to take a moment to wish you a Happy New Year!

Thank you for being part of this year, whether through simple random conversations, shared laughter, funny moments, or memories that we will carry with us.

I know that this year was not always easy. We all had our own battles, and moments when things did not go as planned. But despite everything, we made it this far with a smile and still laughing.

As we welcome another year, I hope we give ourselves more chances to grow, heal, learn, explore, and enjoy the things even how big or smaill life gives us.

May this year bring us new opportunities, patience, louder laughter, perseverance, good health, genuine happiness, and more memories worth keeping.

You always made others laugh, smile, and cherish the every moment. 

I hope you find the courage to start again, the strength to keep going, and the happiness you deserve.

No matter where life takes us, I hope we continue to support one another and make the most out of every moment.

Once again, HAPPY NEW YEAR, YSA!

Here's to another chapter.`;

let index = 0;
let typingTimer;

function typeLetter() {

    clearTimeout(typingTimer);

    if (index < letter.length) {

        // Record the current height
        const previousHeight = message.offsetHeight;

        // Type the next character
        message.textContent += letter.charAt(index);

        index++;

        // Check if a new line has appeared
        const currentHeight = message.offsetHeight;

        if (currentHeight > previousHeight) {

            const letterPaper = document.querySelector(".letter-paper");

            letterPaper.scrollTo({
                top: message.offsetTop + currentHeight -
                    letterPaper.clientHeight + 60,
                behavior: "smooth"
            });

        }

        // Typing speed
        let delay = letter.charAt(index - 1) === "."
            ? 350
            : letter.charAt(index - 1) === ","
            ? 180
            : 28;

        typingTimer = setTimeout(typeLetter, delay);

    } else {

        signature.textContent = "With appreciation,";

        // Show gallery after typing finishes
        setTimeout(() => {

            document.querySelector(".letter-gallery")
                .classList.add("show");

        }, 800);

    }
}
// ===================================
// SCENE 4 - NEW YEAR ENDING
// ===================================

function showEnding() {

    clearTimeout(typingTimer);

    changeScene(4);

}


// ===================================
// REPLAY FUNCTION
// ===================================

function replayLetter() {

    index = 0;

    message.textContent = "";

    signature.textContent = "";

    envelope.classList.remove("open");

    plane.classList.remove("fly");

    changeScene(1);

}
document.querySelector(".letter-gallery")
    .classList.remove("show");

// ===================================
// FLOATING STARS EFFECT
// ===================================

const stars = document.getElementById("stars");

for (let i = 0; i < 30; i++) {

    const star = document.createElement("span");

    star.className = "star";

    star.textContent = "✦";

    star.style.left = Math.random() * 100 + "%";

    star.style.animationDuration =
        (5 + Math.random() * 10) + "s";

    star.style.animationDelay =
        Math.random() * 5 + "s";

    star.style.fontSize =
        (8 + Math.random() * 12) + "px";

    stars.appendChild(star);

}


// ===================================
// BACKGROUND MUSIC CONTROL
// ===================================

function toggleMusic() {

    if (music.paused) {

        music.play();

    } else {

        music.pause();

    }

}
