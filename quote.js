const quotes = [
  "The secret of getting ahead is getting started. — Mark Twain",
  "Do what you can, with what you have, where you are. — Theodore Roosevelt",
  "It always seems impossible until it’s done. — Nelson Mandela",
  "Simplicity is the soul of efficiency. — Austin Freeman",
  "Well begun is half done. — Aristotle",
  "Success is the sum of small efforts, repeated day-in and day-out. — Robert Collier",
];

const output = document.getElementById("output");
const btn = document.getElementById("new-quote");

const two = (n) => String(n).padStart(2, "0");

function currentTimeHHMMSS() {
  const now = new Date();
  const hh = two(now.getHours());
  const mm = two(now.getMinutes());
  const ss = two(now.getSeconds());
  return `${hh}:${mm}:${ss}`;
}


function pickRandomQuote() {
  const idx = Math.floor(Math.random() * quotes.length);
  return quotes[idx];
}

function showRandomQuote() {
  const quote = pickRandomQuote();
  const time = currentTimeHHMMSS();
  output.textContent = `Quote: ${quote} | Time: ${time}`;
}

btn.addEventListener("click", showRandomQuote);
