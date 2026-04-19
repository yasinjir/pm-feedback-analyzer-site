const sampleFeedback = `- The app is useful but finding past sessions is confusing.
- I want an easier way to reschedule matches.
- Notifications are helpful, but there are too many of them.
- It takes too many steps to join a match.
- I would love better filters for searching players.
- Match reminders sometimes come too late.`;

const feedbackInput = document.getElementById("feedback-input");
const feedbackCount = document.getElementById("feedback-count");
const analyzeBtn = document.getElementById("analyze-btn");
const sampleBtn = document.getElementById("sample-btn");
const outputPanel = document.getElementById("output-panel");

function updateFeedbackCount() {
  const count = feedbackInput.value
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean).length;

  feedbackCount.textContent = `${count} raw feedback line${count === 1 ? "" : "s"} ready to analyze`;
}

function flashOutput() {
  outputPanel.classList.remove("output-flash");
  void outputPanel.offsetWidth;
  outputPanel.classList.add("output-flash");
}

feedbackInput.addEventListener("input", updateFeedbackCount);

sampleBtn.addEventListener("click", () => {
  feedbackInput.value = sampleFeedback;
  updateFeedbackCount();
});

analyzeBtn.addEventListener("click", () => {
  updateFeedbackCount();
  flashOutput();
  outputPanel.scrollIntoView({ behavior: "smooth", block: "start" });
});

updateFeedbackCount();
