const BASE_CHAMPIONS = [
  { name: "Moumita Chatterjee", completed: 10, score: 42, accuracy: 91 },
  { name: "Subhajit Mondal", completed: 8, score: 35, accuracy: 86 },
  { name: "Riya Ghosh", completed: 7, score: 29, accuracy: 84 },
  { name: "Tanusree Roy", completed: 5, score: 21, accuracy: 80 },
  { name: "Arindam Biswas", completed: 4, score: 16, accuracy: 76 }
];

document.addEventListener("DOMContentLoaded", () => {
  if (window.__wbMenuInit) return;
  window.__wbMenuInit = true;
  const etBtn = document.getElementById("examToolsBtn"), etMenu = document.getElementById("examToolsMenu");
  if (etBtn && etMenu) {
    etBtn.addEventListener("click", (e) => { e.stopPropagation(); etMenu.classList.toggle("hidden"); });
    document.addEventListener("click", () => etMenu.classList.add("hidden"));
  }
  const mobileBtn = document.getElementById("mobileMenuBtn");
  const mobileMenu = document.getElementById("mobileMenu");
  if (mobileBtn && mobileMenu) {
    mobileBtn.addEventListener("click", () => mobileMenu.classList.toggle("hidden"));
  }
});
