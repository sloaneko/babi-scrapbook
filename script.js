
/* =========================================
   DEAR YOU — PERSONAL CONFIGURATION
========================================= */

// EDIT THESE SETTINGS!

const CONFIG = {

  // Put your actual relationship anniversary here.
  // Format: YYYY-MM-DD
  anniversaryDate: "2025-12-21",

  // Individual photo passwords.
  // Change these into personal clues or inside jokes!
  photoPasswords: [
    "0331 4AM",
    "Binondo",
    "Star City",
    "Double Dose"
  ]

};


/* =========================================
   1. OPEN THE SCRAPBOOK
========================================= */

const openButton = document.getElementById("openArchive");

const scrapbook = document.getElementById("scrapbook");

openButton.addEventListener("click", () => {

  scrapbook.classList.remove("hidden");

  scrapbook.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });

  openButton.textContent = "ARCHIVE OPENED ♡";

});


/* =========================================
   2. PHOTO UNLOCK SYSTEM
========================================= */

const photoCards = document.querySelectorAll(".photo-card");

photoCards.forEach((card, index) => {

  const form = card.querySelector(".unlock-form");
  const input = form.querySelector("input");
  const feedback = card.querySelector(".unlock-feedback");

  const lockScreen = card.querySelector(".photo-lock");
  const photo = card.querySelector(".memory-photo");

  form.addEventListener("submit", (event) => {

    event.preventDefault();

    const enteredPassword = input.value.trim().toLowerCase();

    const correctPassword =
      CONFIG.photoPasswords[index].toLowerCase();

    if (enteredPassword === correctPassword) {

      lockScreen.classList.add("hidden");

      photo.classList.remove("hidden-photo");

      photo.style.animation = "reveal 0.7s ease";

      card.querySelector(".photo-caption").textContent =
        "CORE MEMORY UNLOCKED ⸜(｡˃ ᵕ ˂ )⸝♡";

    } else {

      feedback.textContent =
        "Naur! U didn't remember dis is da worst day of my life ♡";

      input.value = "";

      input.focus();

    }

  });

});


/* =========================================
   3. MUSIC PLAYER
========================================= */

const music = document.getElementById("backgroundMusic");

const musicButton = document.getElementById("musicButton");

musicButton.addEventListener("click", async () => {

  if (music.paused) {

    try {

      await music.play();

      musicButton.textContent = "♫ PAUSED";

    } catch (error) {

      musicButton.textContent = "♫ CHECK YOUR MUSIC FILE";

    }

  } else {

    music.pause();

    musicButton.textContent = "♫ PRESS PLAY !";

  }

});

music.addEventListener("ended", () => {
  musicButton.textContent = "♫ PRESS PLAY !";
});


/* =========================================
   4. DAYS TOGETHER COUNTER
========================================= */

function updateCountdown() {

  const startDate = new Date(
    CONFIG.anniversaryDate + "T00:00:00"
  );

  const now = new Date();

  if (Number.isNaN(startDate.getTime()) || startDate > now) {
    document.getElementById("days").textContent = "---";
    document.getElementById("hours").textContent = "--";
    document.getElementById("minutes").textContent = "--";
    return;
  }

  const difference = now.getTime() - startDate.getTime();

  const totalMinutes = Math.floor(difference / 60000);

  const days = Math.floor(totalMinutes / 1440);

  const hours = Math.floor((totalMinutes % 1440) / 60);

  const minutes = totalMinutes % 60;

  document.getElementById("days").textContent =
    String(days).padStart(3, "0");

  document.getElementById("hours").textContent =
    String(hours).padStart(2, "0");

  document.getElementById("minutes").textContent =
    String(minutes).padStart(2, "0");

}

updateCountdown();

setInterval(updateCountdown, 60000);


/* =========================================
   5. SECRET MESSAGE
========================================= */

const secretButton = document.getElementById("secretButton");

const secretMessage = document.getElementById("secretMessage");

secretButton.addEventListener("click", () => {

  secretMessage.classList.toggle("hidden");

  if (secretMessage.classList.contains("hidden")) {

    secretButton.textContent = "FIND THE SECRET ↗";

  } else {

    secretButton.textContent = "YOU FOUND IT ♡";

    secretMessage.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });

  }

});


/* =========================================
   END OF SCRIPT
========================================= */

