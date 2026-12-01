const input = document.getElementById("temp-input");
const unitSelect = document.getElementById("unit-select");
const convertBtn = document.getElementById("convert-btn");
const errorBox = document.getElementById("error");
const resultBox = document.getElementById("result");
const outC = document.getElementById("out-c");
const outF = document.getElementById("out-f");
const outK = document.getElementById("out-k");

function showError(message) {
  resultBox.hidden = true;
  errorBox.textContent = message;
  errorBox.hidden = false;
}

function convert() {
  errorBox.hidden = true;

  const text = input.value.trim();

  // Validation: empty or non-numeric input
  if (text === "" || isNaN(Number(text))) {
    showError("Please enter a valid number (for example 25 or -10.5).");
    return;
  }

  const value = Number(text);
  const unit = unitSelect.value;
  let celsius;

  // Convert the input to Celsius first
  if (unit === "C") {
    celsius = value;
  } else if (unit === "F") {
    celsius = (value - 32) * 5 / 9;
  } else {
    celsius = value - 273.15;
  }

  // Absolute zero check
  if (celsius < -273.15) {
    showError("Impossible! That is below absolute zero (-273.15°C / -459.67°F / 0 K).");
    return;
  }

  const fahrenheit = celsius * 9 / 5 + 32;
  const kelvin = celsius + 273.15;

  outC.textContent = celsius.toFixed(2) + " °C";
  outF.textContent = fahrenheit.toFixed(2) + " °F";
  outK.textContent = kelvin.toFixed(2) + " K";
  resultBox.hidden = false;
}

convertBtn.addEventListener("click", convert);

// Pressing Enter also converts
input.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    convert();
  }
});