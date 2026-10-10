// defer in index.html makes sure the HTML is ready before this code runs.
const completeButton = document.querySelector("#complete-practice");
const practiceStatus = document.querySelector("#practice-status");

// Native buttons work with a mouse, Enter, or Space without extra key handlers.
completeButton.addEventListener("click", () => {
  practiceStatus.textContent = "Nice work! You built and tested your first Bootstrap page.";
});
