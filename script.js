document.addEventListener('DOMContentLoaded', () => {

  // toggle ingredients list
  const ingredientsList = document.getElementById('ingredientsList');
  const toggleIngredientsBtn = document.getElementById('toggleIngredients');

  toggleIngredientsBtn.addEventListener('click', () => {
    const isOpen = ingredientsList.classList.toggle('is-open');

    if (isOpen) {
      ingredientsList.hidden = false;
      toggleIngredientsBtn.textContent = 'Hide Ingredients';
    } else {
      toggleIngredientsBtn.textContent = 'Show Ingredients';
      setTimeout(() => {
        if (!ingredientsList.classList.contains('is-open')) {
          ingredientsList.hidden = true;
        }
      }, 400);
    }
    toggleIngredientsBtn.setAttribute('aria-expanded', String(isOpen));
  });

  // click an ingredient to check it off
  document.querySelectorAll('.ingredient').forEach((item) => {
    item.addEventListener('click', () => {
      item.classList.toggle('is-checked');
    });
  });

  // toggle steps list
  const stepsList = document.getElementById('stepsList');
  const toggleStepsBtn = document.getElementById('toggleSteps');

  toggleStepsBtn.addEventListener('click', () => {
    const isOpen = stepsList.classList.toggle('is-open');

    if (isOpen) {
      stepsList.hidden = false;
      toggleStepsBtn.textContent = 'Hide Steps';
    } else {
      toggleStepsBtn.textContent = 'Show Steps';
      setTimeout(() => {
        if (!stepsList.classList.contains('is-open')) {
          stepsList.hidden = true;
        }
      }, 400);
    }
    toggleStepsBtn.setAttribute('aria-expanded', String(isOpen));
  });

  // start cooking / next step sequence
  const steps = Array.from(document.querySelectorAll('.step'));
  const startBtn = document.getElementById('startCookingBtn');
  const nextBtn = document.getElementById('nextStepBtn');
  const stepCounter = document.getElementById('stepCounter');
  const progressFill = document.getElementById('progressFill');
  const progressBar = document.getElementById('progressBar');

  let currentStepIndex = -1;

  function updateProgress() {
    const percent = currentStepIndex < 0
      ? 0
      : Math.round(((currentStepIndex + 1) / steps.length) * 100);

    progressFill.style.width = percent + '%';
    progressBar.setAttribute('aria-valuenow', String(percent));
  }

  function highlightStep(index) {
    steps.forEach((step, i) => {
      step.classList.remove('is-active');
      step.classList.toggle('is-done', i < index);
    });

    if (index >= 0 && index < steps.length) {
      steps[index].classList.add('is-active');
      steps[index].scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      stepCounter.textContent = `Step ${index + 1} of ${steps.length}`;
    }
  }

  startBtn.addEventListener('click', () => {
    if (!stepsList.classList.contains('is-open')) {
      toggleStepsBtn.click();
    }

    currentStepIndex = 0;
    highlightStep(currentStepIndex);
    updateProgress();

    nextBtn.disabled = false;
    startBtn.disabled = true;

    startTimer();
  });

  nextBtn.addEventListener('click', () => {
    if (currentStepIndex < steps.length - 1) {
      currentStepIndex++;
      highlightStep(currentStepIndex);
      updateProgress();
    }

    if (currentStepIndex === steps.length - 1) {
      nextBtn.disabled = true;
      nextBtn.textContent = 'All Done!';
      stepCounter.textContent = 'Recipe complete — enjoy!';
    }
  });

  // countdown timer
  const timerBox = document.getElementById('timerBox');
  const timerValue = document.getElementById('timerValue');
  const prepMinutes = parseInt(document.getElementById('prepTimeValue').textContent, 10);

  let remainingSeconds = prepMinutes * 60;
  let timerInterval = null;

  function formatTime(totalSeconds) {
    const m = Math.floor(totalSeconds / 60).toString().padStart(2, '0');
    const s = (totalSeconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  }

  function startTimer() {
    if (timerInterval) return;
    timerBox.hidden = false;
    timerValue.textContent = formatTime(remainingSeconds);

    timerInterval = setInterval(() => {
      remainingSeconds--;
      timerValue.textContent = formatTime(remainingSeconds);

      if (remainingSeconds <= 0) {
        clearInterval(timerInterval);
        timerValue.textContent = "Time's up!";
      }
    }, 1000);
  }

  // print button
  const printBtn = document.getElementById('printBtn');
  printBtn.addEventListener('click', () => window.print());

});
