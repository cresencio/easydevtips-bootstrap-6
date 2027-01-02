// This script is placed after the page controls and before the module has finished loading.
const completeButton = document.querySelector("#complete-practice");
const practiceStatus = document.querySelector("#practice-status");

// Native buttons work with a mouse, Enter, or Space without extra key handlers.
completeButton.addEventListener("click", () => {
  practiceStatus.textContent = "Nice work! You tested the pricing layout at different widths.";
});

// Only hide mobile links after both Bootstrap assets work.
// If either asset is unavailable, the original navigation remains visible.
const bundle = document.querySelector("#bootstrap-bundle");
const menuButton = document.querySelector("#mobile-menu-button");
const navigation = document.querySelector("#lesson-navigation");

// The CSS-only failure case matters too: a missing stylesheet cannot hide
// the collapse panel even if the module loads correctly.
function collapseStylesAvailable() {
  const probe = document.createElement("div");
  probe.className = "collapse";
  probe.setAttribute("aria-hidden", "true");
  document.body.append(probe);
  const available = getComputedStyle(probe).display === "none";
  probe.remove();
  return available;
}

bundle.addEventListener("load", () => {
  if (!collapseStylesAvailable()) return;

  const desktop = window.matchMedia("(min-width: 768px)");
  function preserveMobileFocus() {
    if (!desktop.matches && !navigation.classList.contains("show")
        && navigation.contains(document.activeElement)) {
      menuButton.focus();
    }
  }

  menuButton.hidden = false;
  preserveMobileFocus();
  navigation.classList.add("collapse");
  desktop.addEventListener("change", preserveMobileFocus);
}, { once: true });
