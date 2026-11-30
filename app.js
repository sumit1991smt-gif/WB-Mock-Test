const BASE_CHAMPIONS = [
  { name: "Moumita Chatterjee", userId: "moumita99", completed: 10, score: 42, accuracy: 91 },
  { name: "Subhajit Mondal", userId: "subhajit_wb", completed: 8, score: 35, accuracy: 86 },
  { name: "Riya Ghosh", userId: "riya_icds", completed: 7, score: 29, accuracy: 84 },
  { name: "Tanusree Roy", userId: "tanu_roy", completed: 5, score: 21, accuracy: 80 },
  { name: "Arindam Biswas", userId: "arindam_gp", completed: 4, score: 16, accuracy: 76 }
];

function wbLoadUsers() {
  try { return JSON.parse(localStorage.getItem("wb_mock_users_v1") || "[]"); } catch (e) { return []; }
}
function wbSaveUsers(u) {
  try { localStorage.setItem("wb_mock_users_v1", JSON.stringify(u)); } catch (e) {}
}
function wbGetCurrentUser() {
  try {
    const uid = localStorage.getItem("wb_mock_current_user_v1");
    return wbLoadUsers().find(u => u.id === uid) || null;
  } catch (e) { return null; }
}
function wbSetCurrentUserId(id) {
  try {
    if (id) localStorage.setItem("wb_mock_current_user_v1", id);
    else localStorage.removeItem("wb_mock_current_user_v1");
  } catch (e) {}
}

document.addEventListener("DOMContentLoaded", () => {
  const mobileBtn = document.getElementById("mobileMenuBtn");
  const mobileMenu = document.getElementById("mobileMenu");
  if (mobileBtn && mobileMenu) {
    mobileBtn.addEventListener("click", () => mobileMenu.classList.toggle("hidden"));
  }
  const user = wbGetCurrentUser();
  const loginLink = document.getElementById("headerLoginLink");
  const signupLink = document.getElementById("headerSignupLink");
  const dashLink = document.getElementById("headerDashLink");
  if (user && dashLink) {
    if (loginLink) loginLink.classList.add("hidden");
    if (signupLink) signupLink.classList.add("hidden");
    dashLink.classList.remove("hidden");
    dashLink.textContent = "@" + (user.userId || user.name.split(" ")[0]);
  }
});
