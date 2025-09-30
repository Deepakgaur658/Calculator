const display = document.getElementById('display');


function appendValue(value) {
display.value += value;
}


function clearDisplay() {
display.value = '';
}


function calculate() {
try {
// Evaluate expression safely
let result = eval(display.value);
if (!isFinite(result)) {
throw new Error("Math Error");
}
display.value = result;
} catch (e) {
display.value = "Error";
}
}


// Handle keyboard input
document.addEventListener('keydown', (event) => {
const key = event.key;
if (!isNaN(key) || ['+', '-', '*', '/', '.', '(', ')'].includes(key)) {
appendValue(key);
} else if (key === 'Enter') {
calculate();
} else if (key === 'Backspace') {
display.value = display.value.slice(0, -1);
} else if (key.toLowerCase() === 'c') {
clearDisplay();
}
});