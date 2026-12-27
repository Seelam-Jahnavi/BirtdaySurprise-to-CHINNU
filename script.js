
const noBtn = document.getElementById("noBtn");
const message = document.getElementById("message");

if (noBtn) {

    function moveButton() {

        const x = Math.random() * 180 - 90;
        const y = Math.random() * 100 - 50;

        noBtn.style.transform =
            `translate(${x}px, ${y}px)`;

        message.innerText =
            "Hehe! You can't catch me! 😂💗";
    }

    noBtn.addEventListener("mouseenter", moveButton);

    noBtn.addEventListener("touchstart", (e) => {
        e.preventDefault();
        moveButton();
    }, { passive: false });

    noBtn.addEventListener("click", moveButton);
}


// Birthday confetti
function celebrate() {

    if (typeof confetti !== "function") return;

    confetti({
        particleCount: 200,
        spread: 120,
        origin: { y: 0.6 }
    });

    let end = Date.now() + 3000;

    (function frame() {

        confetti({
            particleCount: 5,
            spread: 80,
            origin: {
                x: Math.random(),
                y: Math.random() * 0.5
            }
        });

        if (Date.now() < end) {
            requestAnimationFrame(frame);
        }

    })();
}


// Final gift surprise
function openGift() {

    const text = document.getElementById("giftText");
    const msg = document.getElementById("giftMessage");

    text.innerText = "Surprise Chinnu!!! 🥳";

    msg.innerText =
        "You are precious, you are amazing, " +
        "and you deserve all the happiness in the world! 💗";

    celebrate();
}
```javascript
function openMedia(src, type) {

    const popup = document.getElementById("mediaPopup");
    const image = document.getElementById("popupImage");
    const video = document.getElementById("popupVideo");

    popup.style.display = "flex";

    if (type === "image") {

        image.src = src;
        image.style.display = "block";

        video.pause();
        video.style.display = "none";

    } else {

        image.style.display = "none";

        video.src = src;
        video.style.display = "block";

        video.load();
        video.play();
    }
}

function closeMedia() {

    const popup = document.getElementById("mediaPopup");
    const video = document.getElementById("popupVideo");

    popup.style.display = "none";

    video.pause();
    video.removeAttribute("src");
    video.load();
}
```