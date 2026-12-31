// This script is placed after the page controls and before the module has finished loading.
const completeButton = document.querySelector("#complete-practice");
const practiceStatus = document.querySelector("#practice-status");

// Native buttons work with a mouse, Enter, or Space without extra key handlers.
completeButton.addEventListener("click", () => {
  practiceStatus.textContent = "Nice work! You built and tested your first Bootstrap page.";
});

// Only hide mobile links after the Bootstrap module actually loads.
// If it is unavailable or blocked, the original navigation remains visible.
const bundle = document.querySelector("#bootstrap-bundle");
const menuButton = document.querySelector("#mobile-menu-button");
const navigation = document.querySelector("#lesson-navigation");

bundle.addEventListener("load", () => {
  navigation.classList.add("collapse");
  menuButton.hidden = false;
}, { once: true });
