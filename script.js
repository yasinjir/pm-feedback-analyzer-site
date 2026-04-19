const sampleFeedback = `- The app is useful but finding past sessions is confusing.
- I want an easier way to reschedule matches.
- Notifications are helpful, but there are too many of them.
- It takes too many steps to join a match.
- I would love better filters for searching players.
- Match reminders sometimes come too late.`;

const feedbackInput = document.getElementById("feedbackInput");
const feedbackCount = document.getElementById("feedbackCount");
const analyzeMain = document.getElementById("analyzeMain");
const analyzeHero = document.getElementById("analyzeHero");
const useSample = document.getElementById("useSample");

function updateCount() {
  const count = feedbackInput.value
    .split("\n")
    .map(line => line.trim())
    .filter(Boolean).length;
  feedbackCount.textContent = count;
}

feedbackInput.addEventListener("input", updateCount);
analyzeMain.addEventListener("click", () => {
  document.getElementById("example").scrollIntoView({ behavior: "smooth", block: "start" });
});
analyzeHero.addEventListener("click", () => {
  document.getElementById("example").scrollIntoView({ behavior: "smooth", block: "start" });
});
useSample.addEventListener("click", () => {
  feedbackInput.value = sampleFeedback;
  updateCount();
});

updateCount();
