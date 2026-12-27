const configurationCount = 43252003274489856000;
const secondsPerYear = 60 * 60 * 24 * 365.25;
const rateForm = document.querySelector("#rate-form");
const rateInput = document.querySelector("#rate");
const timeResult = document.querySelector("#time-result");
const numberFormat = new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 });
const counterTarget = 43_252_003_274_489_856_000n;
const counterDisplay = document.querySelector("#counter");
let counter = 1n;

counterDisplay.textContent = numberFormat.format(counter);
const counterTimer = setInterval(() => {
  counter *= 2n;
  if (counter >= counterTarget) {
    counter = counterTarget;
    clearInterval(counterTimer);
  }

  counterDisplay.textContent = numberFormat.format(counter);
}, 50);

function describeTime(seconds) {
  if (seconds >= secondsPerYear) {
    const years = seconds / secondsPerYear;
    if (years >= 1e12) return `${numberFormat.format(years / 1e12)} trillion years`;
    if (years >= 1e9) return `${numberFormat.format(years / 1e9)} billion years`;
    if (years >= 1e6) return `${numberFormat.format(years / 1e6)} million years`;
    return `${numberFormat.format(years)} years`;
  }
  if (seconds >= 86400) return `${numberFormat.format(seconds / 86400)} days`;
  if (seconds >= 3600) return `${numberFormat.format(seconds / 3600)} hours`;
  if (seconds >= 60) return `${numberFormat.format(seconds / 60)} minutes`;
  return `${numberFormat.format(seconds)} seconds`;
}

rateForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const rate = Number(rateInput.value);
  if (!Number.isFinite(rate) || rate <= 0) {
    timeResult.textContent = "Enter a number greater than zero.";
    return;
  }

  const duration = describeTime(configurationCount / rate);
  timeResult.textContent = `At ${numberFormat.format(rate)} configurations per second, checking every configuration would take about ${duration}.`;
});
