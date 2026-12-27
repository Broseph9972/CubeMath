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

const phaseOneAlgorithm = "R U F' L D2 B R' U2 F D L2 B'";
const phaseTwoAlgorithm = "U R2 D' F2 L2 U2 B2 D R2 U'";
const inversePhaseOneAlgorithm = "B L2 D' F' U2 R B' D2 L' F U' R'";
const inversePhaseTwoAlgorithm = "U R2 D' B2 U2 L2 F2 D R2 U'";
const scrambleAlgorithm = `${inversePhaseTwoAlgorithm} ${inversePhaseOneAlgorithm}`;

const demoStages = [
  {
    title: "Start: a scrambled cube",
    description: "The orientations and positions are mixed up. The solver has not reached either checkpoint yet.",
    cubeCaption: "Drag the cube to rotate it. Press Play in the player controls to watch the computer’s two phases.",
    setupAlg: scrambleAlgorithm,
    alg: `${phaseOneAlgorithm} ${phaseTwoAlgorithm}`,
    play: false,
    statuses: {
      "corner-status": ["Mixed", "pending"],
      "edge-status": ["Mixed", "pending"],
      "slice-status": ["Scattered", "pending"],
      "position-status": ["Scrambled", "pending"]
    }
  },
  {
    title: "Phase 1: the halfway checkpoint",
    description: "Every corner and edge is oriented, and all four middle-slice edges are in the middle slice. Their exact positions can still be wrong.",
    cubeCaption: "Watch Phase 1 move the scrambled cube into the subgroup. The sequence is a fixed example, not a live solve.",
    setupAlg: scrambleAlgorithm,
    alg: phaseOneAlgorithm,
    play: true,
    statuses: {
      "corner-status": ["Oriented", "complete"],
      "edge-status": ["Oriented", "complete"],
      "slice-status": ["In the slice", "complete"],
      "position-status": ["Still scrambled", "progress"]
    }
  },
  {
    title: "Phase 2: solved",
    description: "The restricted moves preserve the Phase 1 properties while putting every piece in its solved position.",
    cubeCaption: "Watch Phase 2 finish from the halfway state using only its restricted move set.",
    setupAlg: inversePhaseTwoAlgorithm,
    alg: phaseTwoAlgorithm,
    play: true,
    statuses: {
      "corner-status": ["Oriented", "complete"],
      "edge-status": ["Oriented", "complete"],
      "slice-status": ["In the slice", "complete"],
      "position-status": ["Solved", "complete"]
    }
  }
];

const demoStepCount = document.querySelector("#demo-step-count");
const demoTitle = document.querySelector("#demo-title");
const demoDescription = document.querySelector("#demo-description");
const demoStatusGrid = document.querySelector(".demo-status-grid");
const phaseCube = document.querySelector("#phase-cube");
const cubePlayerCaption = document.querySelector("#cube-player-caption");
const cubeModuleScript = document.querySelector("#cubing-twisty-module");
customElements.whenDefined("twisty-player").then(() => {
  phaseCube.tempoScale = 2;
});
const demoStageButtons = document.querySelectorAll("[data-demo-stage]");
const previousDemoButton = document.querySelector("#demo-previous");
const nextDemoButton = document.querySelector("#demo-next");
let activeDemoStage = 0;
let cubeStageRequest = 0;

cubeModuleScript.addEventListener("error", () => {
  cubePlayerCaption.textContent = "The 3D cube could not load. Check your internet connection and reload the page.";
});

window.addEventListener("load", () => {
  if (!customElements.get("twisty-player")) {
    cubePlayerCaption.textContent = "The 3D cube library did not load. Check your internet connection and reload the page.";
  }
});

function animateIn(elements) {
  if (!window.gsap || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  window.gsap.fromTo(
    elements,
    { autoAlpha: 0, y: 10, scale: 0.98 },
    {
      autoAlpha: 1,
      y: 0,
      scale: 1,
      duration: 0.35,
      stagger: 0.06,
      ease: "power2.out",
      overwrite: "auto"
    }
  );
}

function showDemoStage(stageIndex) {
  if (stageIndex === activeDemoStage) return;
  activeDemoStage = stageIndex;
  const stage = demoStages[stageIndex];

  demoStepCount.textContent = `Step ${stageIndex + 1} of ${demoStages.length}`;
  demoTitle.textContent = stage.title;
  demoDescription.textContent = stage.description;

  Object.entries(stage.statuses).forEach(([id, [label, status]]) => {
    const indicator = document.querySelector(`#${id}`);
    indicator.textContent = label;
    indicator.dataset.status = status;
  });

  demoStageButtons.forEach((button, index) => {
    button.setAttribute("aria-pressed", String(index === stageIndex));
  });

  previousDemoButton.disabled = stageIndex === 0;
  nextDemoButton.disabled = stageIndex === demoStages.length - 1;
  nextDemoButton.textContent = stageIndex === demoStages.length - 1
    ? "End of demo"
    : `Next: ${stageIndex === 0 ? "Phase 1" : "Solved"}`;

  animateIn([demoTitle, demoDescription, ...demoStatusGrid.children]);
  showCubeStage(stageIndex);
}

function showCubeStage(stageIndex) {
  const request = ++cubeStageRequest;
  const stage = demoStages[stageIndex];
  cubePlayerCaption.textContent = stage.cubeCaption;

  customElements.whenDefined("twisty-player").then(() => {
    if (request !== cubeStageRequest) return;

    phaseCube.experimentalSetupAlg = stage.setupAlg;
    phaseCube.alg = stage.alg;
    phaseCube.jumpToStart();
    if (stage.play) {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        phaseCube.jumpToEnd();
      } else {
        phaseCube.play();
      }
    }
  });
}

demoStageButtons.forEach((button) => {
  button.addEventListener("click", () => {
    showDemoStage(Number(button.dataset.demoStage));
  });
});

previousDemoButton.addEventListener("click", () => {
  showDemoStage(Math.max(0, activeDemoStage - 1));
});

nextDemoButton.addEventListener("click", () => {
  showDemoStage(Math.min(demoStages.length - 1, activeDemoStage + 1));
});

const countStages = [
  {
    title: "Count the corners",
    description: "Arrange the 8 corners and choose their valid orientations.",
    formula: "8! × 3⁷",
    resultLabel: "Corner arrangements:",
    total: 88179840n
  },
  {
    title: "Add the edges",
    description: "Multiply by the 12 edge positions and the valid edge orientations. This is before matching corner and edge permutation parity.",
    formula: "8! × 3⁷ × 12! × 2¹¹",
    resultLabel: "Arrangements before parity:",
    total: 86504006548979712000n
  },
  {
    title: "Apply the parity rule",
    description: "Only half of those corner-and-edge permutation pairs are reachable, so divide by 2.",
    formula: "(8! × 3⁷ × 12! × 2¹¹) ÷ 2",
    resultLabel: "Reachable configurations:",
    total: 43252003274489856000n
  }
];

const countDemoStep = document.querySelector("#count-demo-step");
const countDemoTitle = document.querySelector("#count-demo-title");
const countDemoDescription = document.querySelector("#count-demo-description");
const countDemoFormula = document.querySelector("#count-demo-formula");
const countDemoResultLabel = document.querySelector("#count-demo-result-label");
const countDemoTotal = document.querySelector("#count-demo-total");
const countDemoStageButtons = document.querySelectorAll("[data-count-stage]");
const countDemoPreviousButton = document.querySelector("#count-demo-previous");
const countDemoNextButton = document.querySelector("#count-demo-next");
let activeCountStage = 0;
let countAnimation;

function animateCountTo(target) {
  if (countAnimation) countAnimation.kill();

  if (!window.gsap || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    countDemoTotal.textContent = numberFormat.format(target);
    return;
  }

  const progress = { value: 0 };
  countDemoTotal.textContent = numberFormat.format(0n);
  countAnimation = window.gsap.to(progress, {
    value: 1,
    duration: 0.7,
    ease: "power2.out",
    onUpdate: () => {
      const millionths = BigInt(Math.floor(progress.value * 1_000_000));
      countDemoTotal.textContent = numberFormat.format(target * millionths / 1_000_000n);
    },
    onComplete: () => {
      countDemoTotal.textContent = numberFormat.format(target);
    }
  });
}

function showCountStage(stageIndex) {
  if (stageIndex === activeCountStage) return;
  activeCountStage = stageIndex;
  const stage = countStages[stageIndex];

  countDemoStep.textContent = `Step ${stageIndex + 1} of ${countStages.length}`;
  countDemoTitle.textContent = stage.title;
  countDemoDescription.textContent = stage.description;
  countDemoFormula.textContent = stage.formula;
  countDemoResultLabel.textContent = stage.resultLabel;
  animateCountTo(stage.total);
  animateIn([countDemoTitle, countDemoDescription, countDemoFormula, countDemoTotal]);

  countDemoStageButtons.forEach((button, index) => {
    button.setAttribute("aria-pressed", String(index === stageIndex));
  });

  countDemoPreviousButton.disabled = stageIndex === 0;
  countDemoNextButton.disabled = stageIndex === countStages.length - 1;
  countDemoNextButton.textContent = stageIndex === countStages.length - 1
    ? "Finished"
    : `Next: ${stageIndex === 0 ? "Add edges" : "Apply parity"}`;
}

countDemoStageButtons.forEach((button) => {
  button.addEventListener("click", () => {
    showCountStage(Number(button.dataset.countStage));
  });
});

countDemoPreviousButton.addEventListener("click", () => {
  showCountStage(Math.max(0, activeCountStage - 1));
});

countDemoNextButton.addEventListener("click", () => {
  showCountStage(Math.min(countStages.length - 1, activeCountStage + 1));
});
