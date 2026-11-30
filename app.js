const ARITHMETIC_SET_1 = [
  { topic: "শতকরা ও ছাড়", q: "একটি দোকানে একটি মালা 75% ছাড়ে বিক্রি করা হয়েছে। ছাড়ের পরে মালার বর্তমান মূল্য 60 টাকা হয়েছে। মালার আসল মূল্য কত ছিল?", opts: ["200 টাকা", "220 টাকা", "210 টাকা", "240 টাকা"], ans: 3, sol: "75% ছাড় দেওয়ার পর মালার বিক্রয়মূল্য আসল দামের 25% = 60 টাকা। সুতরাং, আসল মূল্য = (60 ÷ 25) × 100 = 240 টাকা।" },
  { topic: "পরিমিতি (ক্ষেত্রফল)", q: "ধরুন একটি বর্গাকার প্রশ্নপত্রের প্রতিটি পাশের দৈর্ঘ্য 6 সেমি, প্রশ্নপত্রটির ক্ষেত্রফল কত?", opts: ["18 সেমি²", "36 সেমি²", "46 সেমি²", "24 সেমি²"], ans: 1, sol: "বর্গক্ষেত্রের ক্ষেত্রফল = (বাহু)² = 6 × 6 = 36 বর্গসেমি।" },
  { topic: "বর্গমূল", q: "একটি ক্লাবে যতজন সদস্য আছে তারা প্রত্যেকে তত টাকা করে চাঁদা দেওয়ায় মোট 14,641 টাকা চাঁদা উঠল। ক্লাবটির সদস্যসংখ্যা কত জন?", opts: ["109 জন", "111 জন", "101 জন", "121 জন"], ans: 3, sol: "x² = 14641 ⇒ x = √14641 = 121 জন।" },
  { topic: "ঐকিক নিয়ম", q: "10 মিটার ছিট কাপড়ে 5 টি প্যান্ট বানানো সম্ভব হলে, 21 টি প্যান্ট বানাতে কত মিটার ছিট কাপড় লাগবে?", opts: ["10.5 মিটার", "42 মিটার", "105 মিটার", "210 মিটার"], ans: 1, sol: "1 টি প্যান্টে লাগে 2 মিটার। 21 টি প্যান্টে লাগবে 21 × 2 = 42 মিটার।" },
  { topic: "সংখ্যাতত্ত্ব", q: "9602-এর সঙ্গে কোন্ ক্ষুদ্রতম সংখ্যা যোগ করলে যোগফল একটি পূর্ণবর্গ সংখ্যা হবে?", opts: ["8", "2", "7", "4"], ans: 1, sol: "98² = 9604, তাই যোগ করতে হবে 9604 − 9602 = 2।" },
  { topic: "জ্যামিতি (বৃত্ত)", q: "বৃত্ত সম্পর্কে কোন্ কথাটি সঠিক নয়?", opts: ["কেন্দ্র থেকে পরিধির উপরে যে কোনো বিন্দুর দূরত্ব সমান।", "একটিই কেন্দ্র থাকে।", "ব্যাসের উপরে বৃত্তের কেন্দ্র অবস্থান করে না।", "ব্যাসের মান ব্যাসার্ধের চেয়ে বেশি।"], ans: 2, sol: "বৃত্তের ব্যাস সর্বদা কেন্দ্র দিয়ে যায়।" },
  { topic: "বিভাজ্যতা", q: "নিম্নলিখিত কোন্ সংখ্যাটি 11 দিয়ে ভাগ করা যায় না?", opts: ["962049", "974017", "988868", "988878"], ans: 2, sol: "988868-এর ক্ষেত্রে (9+8+6) − (8+8+8) = −1, যা 11 দ্বারা বিভাজ্য নয়।" },
  { topic: "বীজগণিত", q: "নিম্নলিখিত সমীকরণটি সমাধান করুনঃ 3x + 7 = 22", opts: ["x = 5", "x = 6", "x = 7", "x = 8"], ans: 0, sol: "3x = 15 ⇒ x = 5।" },
  { topic: "সময় ও দিন গণনা", q: "প্রত্যেক মাসে 30 দিন, প্রত্যেক সপ্তাহে 7 দিন থাকলে 11 মাস 7 সপ্তাহে কত দিন হবে?", opts: ["390", "337", "349", "379"], ans: 3, sol: "11 × 30 + 7 × 7 = 330 + 49 = 379 দিন।" },
  { topic: "পরিমিতি (পরিধি)", q: "একটি বৃত্তের ব্যাসার্ধ 7 সেমি। তাহলে বৃত্তের পরিধির মান কত?", opts: ["20 সেমি", "44 সেমি", "30 সেমি", "60 সেমি"], ans: 1, sol: "পরিধি = 2 × (22/7) × 7 = 44 সেমি।" },
  { topic: "অনুপাত", q: "এক কেজি চালের দাম 56 টাকা, ডালের দাম 112 টাকা, তেলের দাম 168 টাকা হলে দামের অনুপাত কত?", opts: ["1 : 2 : 3", "3 : 2 : 1", "7 : 14 : 22", "1 : 2 : 4"], ans: 0, sol: "56 : 112 : 168 = 1 : 2 : 3।" },
  { topic: "শতকরা", q: "একটি প্রতিষ্ঠানে 250 জন কর্মী আছে। কর্মকর্তাদের 30% পুরুষ এবং বাকিরা মহিলা। মহিলা কর্মী কতজন?", opts: ["75", "175", "90", "100"], ans: 1, sol: "মহিলা = 70% = 250 × (70/100) = 175 জন।" },
  { topic: "লাভ-ক্ষতি ও ছাড়", q: "একটি দোকানে একটি জিনিসের দাম 100 টাকা। 25% ছাড় দিলে জিনিসটির দাম কত হবে?", opts: ["80 টাকা", "90 টাকা", "75 টাকা", "25 টাকা"], ans: 2, sol: "100 − 25 = 75 টাকা।" },
  { topic: "সাধারণ পাটিগণিত", q: "একজন ছাত্রকে 7 টি গল্প পড়তে বলা হয়েছে। প্রতি গল্পে 10 মিনিট লাগলে মোট কত সময় লাগবে?", opts: ["70 মিনিট", "60 মিনিট", "50 মিনিট", "40 মিনিট"], ans: 0, sol: "7 × 10 = 70 মিনিট।" },
  { topic: "জ্যামিতি (ত্রিভুজ)", q: "একটি সমকোণী ত্রিভুজের একটি কোণ 40 ডিগ্রি হলে বাকি কোণগুলির মান কত ডিগ্রি?", opts: ["90 ও 40", "90 ও 50", "140 ও 0", "90 ও 30"], ans: 1, sol: "180° − (90° + 40°) = 50°। বাকি কোণ দুটি 90° ও 50°।" },
  { topic: "ব্যস্তানুপাত", q: "একটি সেনা শিবিরে 40 জন লোকের 10 দিনের খাবার আছে। 20 জন চলে গেলে বাকিদের কতদিন চলবে?", opts: ["30 দিন", "10 দিন", "20 দিন", "5 দিন"], ans: 2, sol: "(40 × 10) ÷ 20 = 20 দিন।" },
  { topic: "বয়স ও অনুপাত", q: "দুই ভাইয়ের বয়সের অনুপাত 6 : 4, মোট বয়স 50 বছর হলে বয়সের পার্থক্য কত?", opts: ["12 বছর", "11 বছর", "10 বছর", "9 বছর"], ans: 2, sol: "10x = 50 ⇒ x = 5। পার্থক্য = 2x = 10 বছর।" },
  { topic: "সময় ও কার্য", q: "একটি কাজ হারাধন 10 দিনে ও গোবর্ধন 15 দিনে করে। দুজনে একসঙ্গে কতদিনে করবে?", opts: ["9 দিন", "8 দিন", "7 দিন", "6 দিন"], ans: 3, sol: "(10 × 15) ÷ (10 + 15) = 6 দিন।" },
  { topic: "সরল সুদ", q: "কত টাকা বার্ষিক 7.5% সরল সুদে 5 বছরে সুদে-আসলে 11,000 টাকা হয়?", opts: ["9000 টাকা", "8000 টাকা", "7000 টাকা", "6000 টাকা"], ans: 1, sol: "137.5% = 11000 ⇒ আসল = 8000 টাকা।" },
  { topic: "ট্রেন ও গতিবেগ", q: "50 মিটার ট্রেন 100 মিটার প্ল্যাটফর্ম 10 সেকেন্ডে অতিক্রম করলে গতিবেগ কত কিমি/ঘণ্টা?", opts: ["74 কিমি/ঘণ্টা", "54 কিমি/ঘণ্টা", "64 কিমি/ঘণ্টা", "34 কিমি/ঘণ্টা"], ans: 1, sol: "(150 ÷ 10) × (18/5) = 54 কিমি/ঘণ্টা।" }
];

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
