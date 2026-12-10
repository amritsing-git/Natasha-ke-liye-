
const screens = document.querySelectorAll(".screen");

function nextScreen(id) {
  screens.forEach(screen => {
    screen.classList.remove("active");
  });

  document.getElementById(id).classList.add("active");

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}


// Gift box surprise
function openGift() {
  document.getElementById("giftButton").classList.add("hidden");

  const reveal = document.getElementById("reveal");
  reveal.classList.remove("hidden");

  launchHearts();
}


// Hearts animation
function launchHearts() {
  const symbols = ["❤️", "💕", "🌸", "✨", "🌹"];

  for (let i = 0; i < 35; i++) {
    const heart = document.createElement("span");

    heart.className = "petal";
    heart.textContent =
      symbols[Math.floor(Math.random() * symbols.length)];

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (13 + Math.random() * 16) + "px";

    heart.style.setProperty(
      "--drift",
      (Math.random() * 160 - 80) + "px"
    );

    heart.style.animationDuration =
      (3.5 + Math.random() * 3) + "s";

    document.body.appendChild(heart);

    setTimeout(() => {
      heart.remove();
    }, 7000);
  }
}


// Replay website
function replayWebsite() {
  document.getElementById("reveal").classList.add("hidden");

  document.getElementById("giftButton").classList.remove("hidden");

  nextScreen("welcome");
}


// Background falling petals
function makePetal() {
  const petal = document.createElement("span");

  petal.className = "petal";

  const symbols = ["🌸", "·", "♥"];

  petal.textContent =
    symbols[Math.floor(Math.random() * symbols.length)];

  petal.style.left = Math.random() * 100 + "vw";

  petal.style.fontSize =
    (10 + Math.random() * 12) + "px";

  petal.style.setProperty(
    "--drift",
    (Math.random() * 120 - 60) + "px"
  );

  petal.style.animationDuration =
    (7 + Math.random() * 6) + "s";

  document.getElementById("petals").appendChild(petal);

  setTimeout(() => {
    petal.remove();
  }, 14000);
}

setInterval(makePetal, 900);
