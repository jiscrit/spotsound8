const homePage = document.getElementById("home-page");
const module4Page = document.getElementById("module4-page");
const songPage = document.getElementById("song-page");

const openModule4 = document.getElementById("open-module-4");
const backHome = document.getElementById("back-home");

const openSongPage = document.getElementById("open-song-page");
const backModule = document.getElementById("back-module");

openModule4.addEventListener("click", function () {
  homePage.classList.add("hidden");
  module4Page.classList.remove("hidden");
  songPage.classList.add("hidden");
  window.scrollTo(0, 0);
});

backHome.addEventListener("click", function () {
  homePage.classList.remove("hidden");
  module4Page.classList.add("hidden");
  songPage.classList.add("hidden");
  window.scrollTo(0, 0);
});

openSongPage.addEventListener("click", function () {
  homePage.classList.add("hidden");
  module4Page.classList.add("hidden");
  songPage.classList.remove("hidden");
  window.scrollTo(0, 0);
});

backModule.addEventListener("click", function () {
  homePage.classList.add("hidden");
  module4Page.classList.remove("hidden");
  songPage.classList.add("hidden");
  window.scrollTo(0, 0);
});
const toggleLyricsBtn = document.getElementById("toggle-lyrics-btn");
const fullLyricsBox = document.getElementById("full-lyrics-box");

toggleLyricsBtn.addEventListener("click", function () {
  fullLyricsBox.classList.toggle("hidden");

  if (fullLyricsBox.classList.contains("hidden")) {
    toggleLyricsBtn.textContent = "Show the full text";
  } else {
    toggleLyricsBtn.textContent = "Hide the full text";
  }
});
const tfItems = document.querySelectorAll(".tf-item");

tfItems.forEach(item => {
  const buttons = item.querySelectorAll(".tf-btn");

  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      buttons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      item.dataset.user = btn.textContent;
    });
  });
});

const checkTfBtn = document.getElementById("check-tf-btn");
const tfResult = document.getElementById("tf-result");

checkTfBtn.addEventListener("click", () => {
  let correct = 0;
  let answered = 0;

  tfItems.forEach(item => {
    const user = item.dataset.user;
    const answer = item.dataset.answer;

    item.classList.remove("correct", "wrong");

    if (!user) {
      return;
    }

    answered++;

    if (user === answer) {
      item.classList.add("correct");
      correct++;
    } else {
      item.classList.add("wrong");
    }
  });

  if (answered === 0) {
    tfResult.textContent = "Please choose at least one answer.";
  } else {
    tfResult.textContent = `Result: ${correct}/5`;
  }
});
const checkGapsBtn = document.getElementById("check-gaps-btn");
const gapResult = document.getElementById("gap-result");

const correctAnswers = [
  "insecure",
  "walk through",
  "makeup",
  "cover",
  "enough",
  "light up",
  "flip",
  "overwhelmed",
  "hard",
  "desperately",
  "wrong",
  "to prove",
  "being shy",
  "turn away"
];

checkGapsBtn.addEventListener("click", () => {
  const inputs = document.querySelectorAll(".lyric-input");

  let correct = 0;
  let filled = 0;

  inputs.forEach((input, index) => {
    const value = input.value.trim().toLowerCase();
    const answer = correctAnswers[index];

    input.classList.remove("correct", "wrong");

    if (!value) return;
    filled++;

    if (value === answer) {
      input.classList.add("correct");
      correct++;
    } else {
      input.classList.add("wrong");
    }
  });

  if (filled === 0) {
  gapResult.textContent = "Fill at least one answer";
} else {
  gapResult.textContent = `Result: ${correct}/${correctAnswers.length}`;
};
});
const dragWords = document.querySelectorAll(".drag-word");
const dropZones = document.querySelectorAll(".drop-zone");
const wordBank = document.getElementById("word-bank");
const checkDragBtn = document.getElementById("check-drag-btn");
const resetDragBtn = document.getElementById("reset-drag-btn");
const dragResult = document.getElementById("drag-result");

let draggedWord = null;

dragWords.forEach(word => {
  word.addEventListener("dragstart", () => {
    draggedWord = word;
  });
});

[...dropZones, wordBank].forEach(zone => {
  zone.addEventListener("dragover", (e) => {
    e.preventDefault();
  });

  zone.addEventListener("drop", (e) => {
    e.preventDefault();
    if (draggedWord) {
      zone.appendChild(draggedWord);
    }
  });
});

checkDragBtn.addEventListener("click", () => {
  let correctCount = 0;
  let totalPlaced = 0;

  dropZones.forEach(zone => {
    zone.classList.remove("correct-zone", "wrong-zone");

    const expectedGroup = zone.dataset.group;
    const wordsInZone = zone.querySelectorAll(".drag-word");

    if (wordsInZone.length === 0) {
      return;
    }

    totalPlaced += wordsInZone.length;

    let zoneCorrect = true;

    wordsInZone.forEach(word => {
      word.classList.remove("correct-word", "wrong-word");

      if (word.dataset.group === expectedGroup) {
        word.classList.add("correct-word");
        correctCount++;
      } else {
        word.classList.add("wrong-word");
        zoneCorrect = false;
      }
    });

    if (zoneCorrect) {
      zone.classList.add("correct-zone");
    } else {
      zone.classList.add("wrong-zone");
    }
  });

  if (totalPlaced === 0) {
    dragResult.textContent = "Drag at least one word into a box.";
  } else {
    dragResult.textContent = `Result: ${correctCount}/10`;
  }
});

resetDragBtn.addEventListener("click", () => {
  dropZones.forEach(zone => {
    zone.classList.remove("correct-zone", "wrong-zone");

    const words = zone.querySelectorAll(".drag-word");
    words.forEach(word => {
      word.classList.remove("correct-word", "wrong-word");
      wordBank.appendChild(word);
    });
  });

  dragResult.textContent = "";
});
const vocabInputs = document.querySelectorAll(".vocab-input");
const checkVocabBtn = document.getElementById("check-vocab-btn");
const resetVocabBtn = document.getElementById("reset-vocab-btn");
const vocabResult = document.getElementById("vocab-result");

checkVocabBtn.addEventListener("click", () => {
  let correct = 0;
  let filled = 0;

  vocabInputs.forEach(input => {
    const userValue = input.value.trim().toLowerCase();
    const correctAnswer = input.dataset.answer.trim().toLowerCase();

    input.classList.remove("correct", "wrong");

    if (!userValue) return;

    filled++;

    if (userValue === correctAnswer) {
      input.classList.add("correct");
      correct++;
    } else {
      input.classList.add("wrong");
    }
  });

  if (filled === 0) {
    vocabResult.textContent = "Fill at least one answer.";
  } else {
    vocabResult.textContent = `Result: ${correct}/${vocabInputs.length}`;
  }
});

resetVocabBtn.addEventListener("click", () => {
  vocabInputs.forEach(input => {
    input.value = "";
    input.classList.remove("correct", "wrong");
  });

  vocabResult.textContent = "";
});
const openSidebarBtn = document.getElementById("open-sidebar");
const closeSidebarBtn = document.getElementById("close-sidebar");
const sidebar = document.getElementById("sidebar");
const sidebarOverlay = document.getElementById("sidebar-overlay");
const sidebarLinks = document.querySelectorAll(".sidebar-link");

function openSidebar() {
  sidebar.classList.remove("hidden");
  sidebarOverlay.classList.remove("hidden");
}

function closeSidebar() {
  sidebar.classList.add("hidden");
  sidebarOverlay.classList.add("hidden");
}

openSidebarBtn.addEventListener("click", openSidebar);
closeSidebarBtn.addEventListener("click", closeSidebar);
sidebarOverlay.addEventListener("click", closeSidebar);

function showPage(pageId) {
  homePage.classList.add("hidden");
  module4Page.classList.add("hidden");
  songPage.classList.add("hidden");

  if (pageId === "home-page") {
    homePage.classList.remove("hidden");
  }

  if (pageId === "module4-page") {
    module4Page.classList.remove("hidden");
  }

  if (pageId === "song-page") {
    songPage.classList.remove("hidden");
  }
}

sidebarLinks.forEach(link => {
  link.addEventListener("click", () => {
    const targetId = link.dataset.target;
    const pageId = link.dataset.page;

    if (!pageId) {
      showPage("home-page");
      closeSidebar();

      setTimeout(() => {
        const target = document.getElementById(targetId);
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 50);

      return;
    }

    showPage(pageId);
    closeSidebar();

    setTimeout(() => {
      const target = document.getElementById(targetId);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 50);
  });
});