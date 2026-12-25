
const cityFact = document.querySelector("#cityFact");
const factButton = document.querySelector("#factButton");
const themeToggle = document.querySelector("#themeToggle");
const accentButton = document.querySelector("#accentButton");

const facts = [
  "Vancouver's geography makes land-use planning important.",
  "Zoning regulations determine where buildings can be developed.",
  "Higher-density housing can create more homes using limited land.",
  "Public transportation can influence where people choose to live."
];

let factIndex = 0;

function updateCityFact() {
  factIndex = (factIndex + 1) % facts.length;
  cityFact.textContent = facts[factIndex];
}

function toggleTheme() {
  document.body.classList.toggle("dark-mode");

  if (document.body.classList.contains("dark-mode")) {
    themeToggle.textContent = "☀";
  } else {
    themeToggle.textContent = "☾";
  }
}

function changeAccentColor() {
  const currentColor = getComputedStyle(document.documentElement)
    .getPropertyValue("--accent").trim();

  if (currentColor === "#a66b4f") {
    document.documentElement.style.setProperty("--accent", "#587b78");
  } else {
    document.documentElement.style.setProperty("--accent", "#a66b4f");
  }
}

factButton.addEventListener("click", updateCityFact);
themeToggle.addEventListener("click", toggleTheme);
accentButton.addEventListener("click", changeAccentColor);
