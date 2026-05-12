const display = document.getElementById("display");
const historyDisplay = document.getElementById("history");
const buttons = document.querySelectorAll(".button");

let currentValue = "0";
let previousValue = "";
let pendingOperator = "";
let shouldResetDisplay = false;

function updateDisplay() {
  display.textContent = currentValue;
  historyDisplay.textContent = previousValue + (pendingOperator ? ` ${pendingOperator}` : "");
}

function appendNumber(number) {
  if (currentValue === "0" || shouldResetDisplay) {
    currentValue = number;
    shouldResetDisplay = false;
  } else {
    currentValue += number;
  }
}

function appendDecimal() {
  if (shouldResetDisplay) {
    currentValue = "0.";
    shouldResetDisplay = false;
    return;
  }
  if (!currentValue.includes(".")) {
    currentValue += ".";
  }
}

function clearCalculator() {
  currentValue = "0";
  previousValue = "";
  pendingOperator = "";
  shouldResetDisplay = false;
}

function toggleSign() {
  if (currentValue === "0") return;
  currentValue = currentValue.startsWith("-") ? currentValue.slice(1) : `-${currentValue}`;
}

function applyPercent() {
  currentValue = String(parseFloat(currentValue) / 100);
}

function compute() {
  if (!pendingOperator || shouldResetDisplay) return;
  const result = evaluateExpression(previousValue, pendingOperator, currentValue);
  currentValue = String(result);
  previousValue = "";
  pendingOperator = "";
  shouldResetDisplay = true;
}

function evaluateExpression(first, operator, second) {
  const a = parseFloat(first);
  const b = parseFloat(second);

  if (isNaN(a) || isNaN(b)) return second;

  switch (operator) {
    case "+":
      return a + b;
    case "-":
      return a - b;
    case "*":
      return a * b;
    case "/":
      return b === 0 ? "Error" : a / b;
    default:
      return b;
  }
}

function chooseOperator(operator) {
  if (pendingOperator && !shouldResetDisplay) {
    currentValue = String(evaluateExpression(previousValue, pendingOperator, currentValue));
  }
  pendingOperator = operator;
  previousValue = currentValue;
  shouldResetDisplay = true;
}

function handleInput(value) {
  if ("0123456789".includes(value)) {
    appendNumber(value);
  } else if (value === ".") {
    appendDecimal();
  } else if (value === "+" || value === "-" || value === "*" || value === "/") {
    chooseOperator(value);
  } else if (value === "equals") {
    compute();
  } else if (value === "clear") {
    clearCalculator();
  } else if (value === "toggle-sign") {
    toggleSign();
  } else if (value === "percent") {
    applyPercent();
  }
  updateDisplay();
}

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const action = button.dataset.action;
    const value = button.dataset.value;
    handleInput(action || value);
  });
});

window.addEventListener("keydown", (event) => {
  const allowedKeys = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", ".", "+", "-", "*", "/"];
  if (allowedKeys.includes(event.key)) {
    handleInput(event.key);
    event.preventDefault();
    return;
  }

  if (event.key === "Enter" || event.key === "=") {
    handleInput("equals");
    event.preventDefault();
  }

  if (event.key === "Backspace") {
    currentValue = currentValue.length > 1 ? currentValue.slice(0, -1) : "0";
    updateDisplay();
    event.preventDefault();
  }

  if (event.key.toLowerCase() === "c") {
    handleInput("clear");
    event.preventDefault();
  }

  if (event.key === "%") {
    handleInput("percent");
    event.preventDefault();
  }

  if (event.key === "+") {
    chooseOperator("+");
    updateDisplay();
    event.preventDefault();
  }

  if (event.key === "-") {
    chooseOperator("-");
    updateDisplay();
    event.preventDefault();
  }

  if (event.key === "*") {
    chooseOperator("*");
    updateDisplay();
    event.preventDefault();
  }

  if (event.key === "/") {
    chooseOperator("/");
    updateDisplay();
    event.preventDefault();
  }
});

updateDisplay();
