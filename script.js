const display = document.getElementById("display");
const buttons = document.querySelectorAll(".calc-btn");
const historyList = document.getElementById("historyList");
const clearHistoryBtn = document.getElementById("clearHistory");
const toggleModeBtn = document.getElementById("toggleMode");
const modeText = document.getElementById("mode");

let isDegree = true;

toggleModeBtn.onclick = () => {
  isDegree = !isDegree;
  modeText.textContent = isDegree ? "DEG" : "RAD";
  toggleModeBtn.textContent = isDegree ? "RAD" : "DEG";
};

buttons.forEach((btn) => {
  btn.addEventListener("click", () => handle(btn.textContent));
});

function handle(value) {
  if (value === "C") display.value = "";
  else if (value === "⌫") display.value = display.value.slice(0, -1);
  else if (value === "=") calculate();
  else if (["sin", "cos", "tan", "√", "log", "ln", "x²", "π"].includes(value))
    scientific(value);
  else display.value += convert(value);
}

function convert(v) {
  if (v === "×") return "*";
  if (v === "÷") return "/";
  if (v === "−") return "-";
  return v;
}

function calculate() {
  try {
    const result = eval(display.value);
    addHistory(display.value + " = " + result);
    display.value = result;
  } catch {
    error();
  }
}

function scientific(type) {
  let x = parseFloat(display.value);
  if (isDegree) x = (x * Math.PI) / 180;

  let r;
  if (type === "sin") r = Math.sin(x);
  if (type === "cos") r = Math.cos(x);
  if (type === "tan") r = Math.tan(x);
  if (type === "√") r = Math.sqrt(x);
  if (type === "log") r = Math.log10(x);
  if (type === "ln") r = Math.log(x);
  if (type === "x²") r = x * x;
  if (type === "π") r = Math.PI;

  display.value = r;
}

function addHistory(text) {
  const li = document.createElement("li");
  li.textContent = text;
  historyList.prepend(li);
}

clearHistoryBtn.onclick = () => {
  historyList.innerHTML = "";
};

function error() {
  display.value = "Error";
  display.style.color = "red";
  setTimeout(() => {
    display.value = "";
    display.style.color = "#00ff99";
  }, 600);
}
