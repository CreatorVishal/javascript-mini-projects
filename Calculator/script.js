const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");
const clear = document.getElementById("clear");
const equals = document.getElementById("equals");

let currentInput = "";

buttons.forEach(button => {
  button.addEventListener("click", () => {
    const value = button.textContent;

    if (value !== "=" && value !== "C") {
      currentInput += value;
      display.value = currentInput;
    }
  });
});

clear.addEventListener("click", () => {
  currentInput = "";
  display.value = "";
});

equals.addEventListener("click", () => {
  try {
    display.value = eval(currentInput);
    currentInput = display.value;
  } catch {
    display.value = "Error";
    currentInput = "";
  }
});
