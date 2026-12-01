const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");

let current = "0";        // the number being typed
let previous = null;      // the stored number
let operator = null;      // the chosen operator
let waiting = false;      // true right after an operator is pressed
let justEvaluated = false; // true right after "="
let hasError = false;

function updateDisplay() {
  display.textContent = current;
}

function resetAll() {
  current = "0";
  previous = null;
  operator = null;
  waiting = false;
  justEvaluated = false;
  hasError = false;
  updateDisplay();
}

function showError() {
  current = "Error";
  previous = null;
  operator = null;
  waiting = false;
  justEvaluated = false;
  hasError = true;
  updateDisplay();
}

function calculate(a, op, b) {
  if (op === "+") return a + b;
  if (op === "-") return a - b;
  if (op === "*") return a * b;
  if (op === "/") {
    if (b === 0) return null; // division by zero
    return a / b;
  }
  return b;
}

function formatResult(n) {
  // removes floating point noise such as 0.30000000000000004
  return String(parseFloat(n.toFixed(10)));
}

function inputNumber(digit) {
  if (hasError || justEvaluated) {
    resetAll();
  }
  if (waiting) {
    current = digit;
    waiting = false;
  } else {
    current = current === "0" ? digit : current + digit;
  }
  updateDisplay();
}

function inputDecimal() {
  if (hasError || justEvaluated) {
    resetAll();
  }
  if (waiting) {
    current = "0.";
    waiting = false;
  } else if (!current.includes(".")) {
    current += ".";
  }
  updateDisplay();
}

function chooseOperator(op) {
  if (hasError) return;

  // Operator chaining: 5 + 3 then × evaluates 5 + 3 first
  if (operator && !waiting) {
    const result = calculate(previous, operator, Number(current));
    if (result === null) {
      showError();
      return;
    }
    current = formatResult(result);
    previous = Number(current);
    updateDisplay();
  } else if (!operator) {
    previous = Number(current);
  }

  operator = op;
  waiting = true;
  justEvaluated = false;
}

function pressEquals() {
  if (hasError || !operator || waiting) return;

  const result = calculate(previous, operator, Number(current));
  if (result === null) {
    showError();
    return;
  }

  current = formatResult(result);
  previous = null;
  operator = null;
  justEvaluated = true;
  updateDisplay();
}

function backspace() {
  if (hasError) {
    resetAll();
    return;
  }
  if (waiting || justEvaluated) return;

  current = current.slice(0, -1);
  if (current === "" || current === "-") {
    current = "0";
  }
  updateDisplay();
}

// Event listeners on all buttons (no inline onclick)
buttons.forEach(function (button) {
  button.addEventListener("click", function () {
    const num = button.dataset.num;
    const op = button.dataset.op;
    const action = button.dataset.action;

    if (num !== undefined) inputNumber(num);
    else if (op !== undefined) chooseOperator(op);
    else if (action === "decimal") inputDecimal();
    else if (action === "equals") pressEquals();
    else if (action === "clear") resetAll();
    else if (action === "backspace") backspace();
  });
});

// Keyboard support (bonus)
document.addEventListener("keydown", function (event) {
  const key = event.key;
  if (key >= "0" && key <= "9") inputNumber(key);
  else if (key === ".") inputDecimal();
  else if (key === "+" || key === "-" || key === "*" || key === "/") chooseOperator(key);
  else if (key === "Enter" || key === "=") pressEquals();
  else if (key === "Backspace") backspace();
  else if (key === "Escape") resetAll();
});

updateDisplay();