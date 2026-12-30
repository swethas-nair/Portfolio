const sectionLabels = Array.from(document.querySelectorAll("[data-section-label]"));
const sections = sectionLabels.map((label) => ({
  label,
  section: document.getElementById(label.dataset.sectionLabel),
}));

function updateCurrentSection() {
  const marker = window.innerHeight * 0.35;
  let current = null;

  sections.forEach(({ label, section }) => {
    if (!section) return;
    const bounds = section.getBoundingClientRect();
    if (bounds.top <= marker && bounds.bottom > marker) {
      current = label;
    }
  });

  sectionLabels.forEach((label) => {
    const isCurrent = label === current;
    label.classList.toggle("is-current", isCurrent);
    if (isCurrent) {
      label.setAttribute("aria-current", "location");
    } else {
      label.removeAttribute("aria-current");
    }
  });
}

window.addEventListener("scroll", updateCurrentSection, { passive: true });
window.addEventListener("resize", updateCurrentSection);
updateCurrentSection();
