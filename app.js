let display = document.getElementById('display');

// Adds numbers or operators to the screen
function appendToDisplay(input) {
    if (display.innerText === '0') {
        display.innerText = input;
    } else {
        display.innerText += input;
    }
}

// Clears everything
function clearDisplay() {
    display.innerText = '0';
}

// Deletes the last character
function deleteLast() {
    if (display.innerText.length > 1) {
        display.innerText = display.innerText.slice(0, -1);
    } else {
        display.innerText = '0';
    }
}

// Performs the calculation
function calculate() {
    try {
        display.innerText = eval(display.innerText);
    } catch (error) {
        display.innerText = "Error";
        setTimeout(clearDisplay, 1500); // Reset after 1.5s
    }
}