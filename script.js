const homePage = document.getElementById("home-page");
const module4Page = document.getElementById("module4-page");
const module5Page = document.getElementById("module5-page");
const songPage = document.getElementById("song-page");
const unprettySongPage = document.getElementById("unpretty-song-page");
const waterSongPage = document.getElementById("water-song-page");
const mercySongPage = document.getElementById("mercy-song-page");

const openModule4 = document.getElementById("open-module-4");
const backHome = document.getElementById("back-home");

const openModule5 = document.getElementById("open-module-5");
const backHomeFromModule5 = document.getElementById("back-home-from-module5");

const openSongPage = document.getElementById("open-song-page");
const backModule = document.getElementById("back-module");

const openUnprettySongPage = document.getElementById("open-unpretty-song-page");
const backModule4FromUnpretty = document.getElementById("back-module4-from-unpretty");

const openWaterSongPage = document.getElementById("open-water-song-page");
const backModule5FromWater = document.getElementById("back-module5-from-water");

const openMercySongPage = document.getElementById("open-mercy-song-page");
const backModule5FromMercy = document.getElementById("back-module5-from-mercy");

openWaterSongPage.addEventListener("click", function () {
  homePage.classList.add("hidden");
  module4Page.classList.add("hidden");
  module5Page.classList.add("hidden");
  songPage.classList.add("hidden");
  waterSongPage.classList.add("hidden");
  waterSongPage.classList.remove("hidden");
  window.scrollTo(0, 0);
});

backModule5FromWater.addEventListener("click", function () {
  homePage.classList.add("hidden");
  module4Page.classList.add("hidden");
  module5Page.classList.remove("hidden");
  songPage.classList.add("hidden");
  waterSongPage.classList.add("hidden");
  window.scrollTo(0, 0);
});

openMercySongPage.addEventListener("click", function () {
  homePage.classList.add("hidden");
  module4Page.classList.add("hidden");
  module5Page.classList.add("hidden");
  songPage.classList.add("hidden");
  waterSongPage.classList.add("hidden");
  mercySongPage.classList.remove("hidden");
  window.scrollTo(0, 0);
});

backModule5FromMercy.addEventListener("click", function () {
  homePage.classList.add("hidden");
  module4Page.classList.add("hidden");
  module5Page.classList.remove("hidden");
  songPage.classList.add("hidden");
  waterSongPage.classList.add("hidden");
  mercySongPage.classList.add("hidden");
  window.scrollTo(0, 0);
});

openModule4.addEventListener("click", function () {
  homePage.classList.add("hidden");
  module4Page.classList.remove("hidden");
  songPage.classList.add("hidden");
  waterSongPage.classList.add("hidden");
  window.scrollTo(0, 0);
});

backHome.addEventListener("click", function () {
  homePage.classList.remove("hidden");
  module4Page.classList.add("hidden");
  songPage.classList.add("hidden");
  waterSongPage.classList.add("hidden");
  window.scrollTo(0, 0);
});

openModule5.addEventListener("click", function () {
  homePage.classList.add("hidden");
  module4Page.classList.add("hidden");
  module5Page.classList.remove("hidden");
  songPage.classList.add("hidden");
  waterSongPage.classList.add("hidden");
  window.scrollTo(0, 0);
});

backHomeFromModule5.addEventListener("click", function () {
  homePage.classList.remove("hidden");
  module4Page.classList.add("hidden");
  module5Page.classList.add("hidden");
  songPage.classList.add("hidden");
  waterSongPage.classList.add("hidden");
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

openUnprettySongPage.addEventListener("click", function () {
  homePage.classList.add("hidden");
  module4Page.classList.add("hidden");
  module5Page.classList.add("hidden");
  songPage.classList.add("hidden");
  waterSongPage.classList.add("hidden");
  mercySongPage.classList.add("hidden");
  unprettySongPage.classList.remove("hidden");
  window.scrollTo(0, 0);
});

backModule4FromUnpretty.addEventListener("click", function () {
  homePage.classList.add("hidden");
  module4Page.classList.remove("hidden");
  module5Page.classList.add("hidden");
  songPage.classList.add("hidden");
  waterSongPage.classList.add("hidden");
  mercySongPage.classList.add("hidden");
  unprettySongPage.classList.add("hidden");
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
  module5Page.classList.add("hidden");
  songPage.classList.add("hidden");
  waterSongPage.classList.add("hidden");
  mercySongPage.classList.add("hidden");

  if (typeof unprettySongPage !== "undefined" && unprettySongPage) {
    unprettySongPage.classList.add("hidden");
  }

  const page = document.getElementById(pageId);

  if (page) {
    page.classList.remove("hidden");
  }
}

sidebarLinks.forEach(link => {
  link.addEventListener("click", () => {
    const targetId = link.dataset.target;
    const pageId = link.dataset.page || "home-page";

    sidebarLinks.forEach(item => item.classList.remove("active-sidebar-link"));
    link.classList.add("active-sidebar-link");

    showPage(pageId);
    closeSidebar();

    setTimeout(() => {
      const target = document.getElementById(targetId);

      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      } else {
        window.scrollTo(0, 0);
      }
    }, 80);
  });
});
// MODULE 5 — Don't Go Near The Water: show full text
const toggleWaterLyricsBtn = document.getElementById("toggle-water-lyrics-btn");
const waterFullLyricsBox = document.getElementById("water-full-lyrics-box");

toggleWaterLyricsBtn.addEventListener("click", function () {
  waterFullLyricsBox.classList.toggle("hidden");

  if (waterFullLyricsBox.classList.contains("hidden")) {
    toggleWaterLyricsBtn.textContent = "Show the full text";
  } else {
    toggleWaterLyricsBtn.textContent = "Hide the full text";
  }
});

// MODULE 5 — Task 2 gaps
const checkWaterGapsBtn = document.getElementById("check-water-gaps-btn");
const waterGapResult = document.getElementById("water-gap-result");

const waterGapAnswers = [
  "rivers",
  "streams",
  "touched by",
  "poison floating",
  "threatens",
  "oceans",
  "ecological aftermath",
  "cool",
  "song",
  "help"
];

checkWaterGapsBtn.addEventListener("click", () => {
  const inputs = document.querySelectorAll(".water-gap-input");

  let correct = 0;
  let filled = 0;

  inputs.forEach((input, index) => {
    const value = input.value.trim().toLowerCase();
    const answer = waterGapAnswers[index];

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
    waterGapResult.textContent = "Fill at least one answer.";
  } else {
    waterGapResult.textContent = `Result: ${correct}/${waterGapAnswers.length}`;
  }
});

// MODULE 5 — Task 3 terms
const waterTermInputs = document.querySelectorAll(".water-term-input");
const checkWaterTermsBtn = document.getElementById("check-water-terms-btn");
const resetWaterTermsBtn = document.getElementById("reset-water-terms-btn");
const waterTermsResult = document.getElementById("water-terms-result");

checkWaterTermsBtn.addEventListener("click", () => {
  let correct = 0;
  let filled = 0;

  waterTermInputs.forEach(input => {
    const value = input.value.trim().toLowerCase();
    const answer = input.dataset.answer.trim().toLowerCase();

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
    waterTermsResult.textContent = "Fill at least one answer.";
  } else {
    waterTermsResult.textContent = `Result: ${correct}/${waterTermInputs.length}`;
  }
});

resetWaterTermsBtn.addEventListener("click", () => {
  waterTermInputs.forEach(input => {
    input.value = "";
    input.classList.remove("correct", "wrong");
  });

  waterTermsResult.textContent = "";
});

// MODULE 5 — Task 4 word order
const orderWords = document.querySelectorAll(".order-word");
const orderContainers = document.querySelectorAll(".order-bank, .order-drop");
const checkWaterOrderBtn = document.getElementById("check-water-order-btn");
const resetWaterOrderBtn = document.getElementById("reset-water-order-btn");
const waterOrderResult = document.getElementById("water-order-result");

let draggedOrderWord = null;

orderWords.forEach(word => {
  word.addEventListener("dragstart", () => {
    draggedOrderWord = word;
  });
});

orderContainers.forEach(container => {
  container.addEventListener("dragover", (e) => {
    e.preventDefault();
  });

  container.addEventListener("drop", (e) => {
    e.preventDefault();

    if (draggedOrderWord) {
      container.appendChild(draggedOrderWord);
    }
  });
});

checkWaterOrderBtn.addEventListener("click", () => {
  const tasks = document.querySelectorAll(".word-order-item");
  let correct = 0;
  let answered = 0;

  tasks.forEach(task => {
    const drop = task.querySelector(".order-drop");
    const words = drop.querySelectorAll(".order-word");

    task.classList.remove("correct", "wrong");

    if (words.length === 0) return;

    answered++;

    const userSentence = Array.from(words)
      .map(word => word.textContent.trim())
      .join(" ");

    const answer = task.dataset.answer.trim();

    if (userSentence === answer) {
      task.classList.add("correct");
      correct++;
    } else {
      task.classList.add("wrong");
    }
  });

  if (answered === 0) {
    waterOrderResult.textContent = "Complete at least one sentence.";
  } else {
    waterOrderResult.textContent = `Result: ${correct}/5`;
  }
});

resetWaterOrderBtn.addEventListener("click", () => {
  const tasks = document.querySelectorAll(".word-order-item");

  tasks.forEach(task => {
    const bank = task.querySelector(".order-bank");
    const drop = task.querySelector(".order-drop");
    const words = drop.querySelectorAll(".order-word");

    task.classList.remove("correct", "wrong");

    words.forEach(word => {
      bank.appendChild(word);
    });
  });

  waterOrderResult.textContent = "";
});
// MODULE 5 — Mercy Mercy Me: show full text
const toggleMercyLyricsBtn = document.getElementById("toggle-mercy-lyrics-btn");
const mercyFullLyricsBox = document.getElementById("mercy-full-lyrics-box");

toggleMercyLyricsBtn.addEventListener("click", function () {
  mercyFullLyricsBox.classList.toggle("hidden");

  if (mercyFullLyricsBox.classList.contains("hidden")) {
    toggleMercyLyricsBtn.textContent = "Show the full text";
  } else {
    toggleMercyLyricsBtn.textContent = "Hide the full text";
  }
});

// MODULE 5 — Mercy Mercy Me: Task 2 gaps
const checkMercyGapsBtn = document.getElementById("check-mercy-gaps-btn");
const mercyGapResult = document.getElementById("mercy-gap-result");

const mercyGapAnswers = [
  "blue skies",
  "poison",
  "wasted",
  "seas",
  "mercury",
  "radiation",
  "animals",
  "birds",
  "overcrowded",
  "abuse"
];

checkMercyGapsBtn.addEventListener("click", () => {
  const inputs = document.querySelectorAll(".mercy-gap-input");

  let correct = 0;
  let filled = 0;

  inputs.forEach((input, index) => {
    const value = input.value.trim().toLowerCase();
    const answer = mercyGapAnswers[index];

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
    mercyGapResult.textContent = "Fill at least one answer.";
  } else {
    mercyGapResult.textContent = `Result: ${correct}/${mercyGapAnswers.length}`;
  }
});

// MODULE 5 — Mercy Mercy Me: Task 3 terms
const mercyTermInputs = document.querySelectorAll(".mercy-term-input");
const checkMercyTermsBtn = document.getElementById("check-mercy-terms-btn");
const resetMercyTermsBtn = document.getElementById("reset-mercy-terms-btn");
const mercyTermsResult = document.getElementById("mercy-terms-result");

checkMercyTermsBtn.addEventListener("click", () => {
  let correct = 0;
  let filled = 0;

  mercyTermInputs.forEach(input => {
    const value = input.value.trim().toLowerCase();
    const answer = input.dataset.answer.trim().toLowerCase();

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
    mercyTermsResult.textContent = "Fill at least one answer.";
  } else {
    mercyTermsResult.textContent = `Result: ${correct}/${mercyTermInputs.length}`;
  }
});

resetMercyTermsBtn.addEventListener("click", () => {
  mercyTermInputs.forEach(input => {
    input.value = "";
    input.classList.remove("correct", "wrong");
  });

  mercyTermsResult.textContent = "";
});

// MODULE 5 — Mercy Mercy Me: Task 4 choices
const mercyChoiceItems = document.querySelectorAll(".mercy-choice-item");
const checkMercyChoiceBtn = document.getElementById("check-mercy-choice-btn");
const resetMercyChoiceBtn = document.getElementById("reset-mercy-choice-btn");
const mercyChoiceResult = document.getElementById("mercy-choice-result");

checkMercyChoiceBtn.addEventListener("click", () => {
  let correct = 0;
  let answered = 0;

  mercyChoiceItems.forEach(item => {
    const correctAnswer = item.dataset.answer;
    const selected = item.querySelector("input:checked");

    item.classList.remove("correct", "wrong");

    if (!selected) return;

    answered++;

    if (selected.value === correctAnswer) {
      item.classList.add("correct");
      correct++;
    } else {
      item.classList.add("wrong");
    }
  });

  if (answered === 0) {
    mercyChoiceResult.textContent = "Choose at least one answer.";
  } else {
    mercyChoiceResult.textContent = `Result: ${correct}/${mercyChoiceItems.length}`;
  }
});

resetMercyChoiceBtn.addEventListener("click", () => {
  mercyChoiceItems.forEach(item => {
    item.classList.remove("correct", "wrong");

    const inputs = item.querySelectorAll("input");
    inputs.forEach(input => input.checked = false);
  });

  mercyChoiceResult.textContent = "";
});

// MODULE 5 — Mercy Mercy Me: Task 5 sentence drag & drop
const mercySentenceCards = document.querySelectorAll(".sentence-card");
const mercySentenceDropZones = document.querySelectorAll(".sentence-drop-zone");
const mercySentenceBank = document.getElementById("mercy-sentence-bank");
const checkMercySentencesBtn = document.getElementById("check-mercy-sentences-btn");
const resetMercySentencesBtn = document.getElementById("reset-mercy-sentences-btn");
const mercySentencesResult = document.getElementById("mercy-sentences-result");

let draggedMercySentence = null;

mercySentenceCards.forEach(card => {
  card.addEventListener("dragstart", () => {
    draggedMercySentence = card;
  });
});

[...mercySentenceDropZones, mercySentenceBank].forEach(zone => {
  zone.addEventListener("dragover", (e) => {
    e.preventDefault();
  });

  zone.addEventListener("drop", (e) => {
    e.preventDefault();

    if (draggedMercySentence) {
      zone.appendChild(draggedMercySentence);
    }
  });
});

checkMercySentencesBtn.addEventListener("click", () => {
  let correct = 0;
  let filled = 0;

  mercySentenceDropZones.forEach(zone => {
    const card = zone.querySelector(".sentence-card");

    zone.classList.remove("correct-zone", "wrong-zone");

    if (!card) return;

    filled++;

    const userAnswer = card.textContent.trim();
    const correctAnswer = zone.dataset.answer.trim();

    if (userAnswer === correctAnswer) {
      zone.classList.add("correct-zone");
      correct++;
    } else {
      zone.classList.add("wrong-zone");
    }
  });

  if (filled === 0) {
    mercySentencesResult.textContent = "Drag at least one sentence into a gap.";
  } else {
    mercySentencesResult.textContent = `Result: ${correct}/${mercySentenceDropZones.length}`;
  }
});

resetMercySentencesBtn.addEventListener("click", () => {
  mercySentenceDropZones.forEach(zone => {
    zone.classList.remove("correct-zone", "wrong-zone");

    const card = zone.querySelector(".sentence-card");
    if (card) {
      mercySentenceBank.appendChild(card);
    }
  });

  mercySentencesResult.textContent = "";
});
// MODULE 4 — Unpretty: show full text
const toggleUnprettyLyricsBtn = document.getElementById("toggle-unpretty-lyrics-btn");
const unprettyFullLyricsBox = document.getElementById("unpretty-full-lyrics-box");

if (toggleUnprettyLyricsBtn && unprettyFullLyricsBox) {
  toggleUnprettyLyricsBtn.addEventListener("click", function () {
    unprettyFullLyricsBox.classList.toggle("hidden");

    if (unprettyFullLyricsBox.classList.contains("hidden")) {
      toggleUnprettyLyricsBtn.textContent = "Show the full text";
    } else {
      toggleUnprettyLyricsBtn.textContent = "Hide the full text";
    }
  });
}


// MODULE 4 — Unpretty: Task 2 gaps
const checkUnprettyGapsBtn = document.getElementById("check-unpretty-gaps-btn");
const unprettyGapResult = document.getElementById("unpretty-gap-result");

const unprettyGapAnswers = [
  "shoes",
  "unpretty",
  "beautiful",
  "hair",
  "outsides",
  "insides",
  "blame",
  "tripping",
  "hair",
  "nose",
  "makeup",
  "unpretty",
  "insecure",
  "cute",
  "skinny",
  "get rid"
];

if (checkUnprettyGapsBtn && unprettyGapResult) {
  checkUnprettyGapsBtn.addEventListener("click", () => {
    const inputs = document.querySelectorAll(".unpretty-gap-input");

    let correct = 0;
    let filled = 0;

    inputs.forEach((input, index) => {
      const value = input.value.trim().toLowerCase();
      const answer = unprettyGapAnswers[index];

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
      unprettyGapResult.textContent = "Fill at least one answer.";
    } else {
      unprettyGapResult.textContent = `Result: ${correct}/${unprettyGapAnswers.length}`;
    }
  });
}


// MODULE 4 — Unpretty: Task 3 synonym groups
const synonymWords = document.querySelectorAll(".synonym-word");
const synonymZones = document.querySelectorAll(".synonym-zone");
const unprettySynonymBank = document.getElementById("unpretty-synonym-bank");
const checkUnprettySynonymsBtn = document.getElementById("check-unpretty-synonyms-btn");
const resetUnprettySynonymsBtn = document.getElementById("reset-unpretty-synonyms-btn");
const unprettySynonymsResult = document.getElementById("unpretty-synonyms-result");

let draggedSynonymWord = null;

synonymWords.forEach(word => {
  word.addEventListener("dragstart", () => {
    draggedSynonymWord = word;
  });
});

[...synonymZones, unprettySynonymBank].forEach(zone => {
  if (!zone) return;

  zone.addEventListener("dragover", (e) => {
    e.preventDefault();
  });

  zone.addEventListener("drop", (e) => {
    e.preventDefault();

    if (draggedSynonymWord) {
      zone.appendChild(draggedSynonymWord);
    }
  });
});

if (checkUnprettySynonymsBtn && unprettySynonymsResult) {
  checkUnprettySynonymsBtn.addEventListener("click", () => {
    let correctZones = 0;
    let answeredZones = 0;

    synonymZones.forEach(zone => {
      const expectedGroup = zone.dataset.group;
      const words = zone.querySelectorAll(".synonym-word");

      zone.classList.remove("correct-zone", "wrong-zone");

      if (words.length === 0) return;

      answeredZones++;

      let zoneIsCorrect = words.length === 2;

      words.forEach(word => {
        if (word.dataset.group !== expectedGroup) {
          zoneIsCorrect = false;
        }
      });

      if (zoneIsCorrect) {
        zone.classList.add("correct-zone");
        correctZones++;
      } else {
        zone.classList.add("wrong-zone");
      }
    });

    if (answeredZones === 0) {
      unprettySynonymsResult.textContent = "Drag at least one pair into a box.";
    } else {
      unprettySynonymsResult.textContent = `Result: ${correctZones}/6`;
    }
  });
}

if (resetUnprettySynonymsBtn && unprettySynonymBank) {
  resetUnprettySynonymsBtn.addEventListener("click", () => {
    synonymZones.forEach(zone => {
      zone.classList.remove("correct-zone", "wrong-zone");

      const words = zone.querySelectorAll(".synonym-word");
      words.forEach(word => {
        unprettySynonymBank.appendChild(word);
      });
    });

    unprettySynonymsResult.textContent = "";
  });
}


// MODULE 4 — Unpretty: Task 5 dialogue drag & drop
const dialogueCards = document.querySelectorAll(".dialogue-card-option");
const dialogueDropZones = document.querySelectorAll(".dialogue-drop-zone");
const unprettyDialogueBank = document.getElementById("unpretty-dialogue-bank");
const checkUnprettyDialogueBtn = document.getElementById("check-unpretty-dialogue-btn");
const resetUnprettyDialogueBtn = document.getElementById("reset-unpretty-dialogue-btn");
const unprettyDialogueResult = document.getElementById("unpretty-dialogue-result");

let draggedDialogueCard = null;

dialogueCards.forEach(card => {
  card.addEventListener("dragstart", () => {
    draggedDialogueCard = card;
  });
});

[...dialogueDropZones, unprettyDialogueBank].forEach(zone => {
  if (!zone) return;

  zone.addEventListener("dragover", (e) => {
    e.preventDefault();
  });

  zone.addEventListener("drop", (e) => {
    e.preventDefault();

    if (draggedDialogueCard) {
      zone.appendChild(draggedDialogueCard);
    }
  });
});

if (checkUnprettyDialogueBtn && unprettyDialogueResult) {
  checkUnprettyDialogueBtn.addEventListener("click", () => {
    let correct = 0;
    let filled = 0;

    dialogueDropZones.forEach(zone => {
      const card = zone.querySelector(".dialogue-card-option");

      zone.classList.remove("correct-zone", "wrong-zone");

      if (!card) return;

      filled++;

      const userAnswer = card.textContent.trim().toLowerCase();
      const correctAnswer = zone.dataset.answer.trim().toLowerCase();

      if (userAnswer === correctAnswer) {
        zone.classList.add("correct-zone");
        correct++;
      } else {
        zone.classList.add("wrong-zone");
      }
    });

    if (filled === 0) {
      unprettyDialogueResult.textContent = "Drag at least one phrase into a blank.";
    } else {
      unprettyDialogueResult.textContent = `Result: ${correct}/${dialogueDropZones.length}`;
    }
  });
}

if (resetUnprettyDialogueBtn && unprettyDialogueBank) {
  resetUnprettyDialogueBtn.addEventListener("click", () => {
    dialogueDropZones.forEach(zone => {
      zone.classList.remove("correct-zone", "wrong-zone");

      const card = zone.querySelector(".dialogue-card-option");
      if (card) {
        unprettyDialogueBank.appendChild(card);
      }
    });

    unprettyDialogueResult.textContent = "";
  });
}