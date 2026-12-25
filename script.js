const searchInput = document.getElementById("skillSearch");
const filterButtons = [...document.querySelectorAll(".filter-chip")];
const skillCards = [...document.querySelectorAll(".skill-card")];
const emptyState = document.getElementById("emptyState");
let activeFilter = "all";

function filterSkills() {
  const term = searchInput.value.trim().toLowerCase();
  let visibleCount = 0;
  skillCards.forEach((card) => {
    const matchesCategory = activeFilter === "all" || card.dataset.category === activeFilter;
    const searchableText = `${card.dataset.search} ${card.innerText}`.toLowerCase();
    const matchesSearch = searchableText.includes(term);
    const visible = matchesCategory && matchesSearch;
    card.hidden = !visible;
    if (visible) visibleCount++;
  });
  emptyState.hidden = visibleCount !== 0;
}

searchInput.addEventListener("input", filterSkills);
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    filterButtons.forEach((item) => {
      const selected = item === button;
      item.classList.toggle("active", selected);
      item.setAttribute("aria-pressed", String(selected));
    });
    filterSkills();
  });
});

document.getElementById("swapForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("studentName").value.trim();
  const teach = document.getElementById("teachSkill").value.trim();
  const learn = document.getElementById("learnSkill").value.trim();
  const message = document.getElementById("formMessage");
  message.textContent = `Thanks, ${name}! Your demo exchange is ready: you can teach ${teach} and want to learn ${learn}. This confirmation is shown locally; no information has been sent or stored.`;
  message.hidden = false;
  message.scrollIntoView({ behavior: "smooth", block: "nearest" });
  event.target.reset();
});

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "×" : "☰";
});
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});
document.getElementById("year").textContent = new Date().getFullYear();

// Small keyboard shortcut: Ctrl/Cmd + K focuses the skill search.
document.addEventListener("keydown", (event) => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    searchInput.focus();
    document.getElementById("explore").scrollIntoView({ behavior: "smooth" });
  }
});
