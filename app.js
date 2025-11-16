/*-------------------------------- Constants --------------------------------*/

const operate = {
    '+': (num1, num2) => num1 + num2,
    '-': (num1, num2) => num1 - num2,
    '*': (num1, num2) => num1 * num2,
    '/': (num1, num2) => num1 / num2,
};


/*-------------------------------- Variables --------------------------------*/

let firstNum = null;
let operation = null;
let waitForNewNum = false;
let displayNum = '0';


/*------------------------ Cached Element References ------------------------*/

const calculator = document.querySelector('#calculator');
const display = document.querySelector('.display');
const buttons = document.querySelectorAll('.button');


/*----------------------------- Event Listeners -----------------------------*/

buttons.forEach((button) => {
  button.addEventListener('click', (event) => {
    console.log(`forEach listener log: ${event.target.innerText}`);
    handleButtonClick(event);
  });
});

/*-------------------------------- Functions --------------------------------*/

function handleButtonClick(event) {
    const { target } = event;

    if (!target.classList.contains('button')) {
        return;
    }

    if (target.innerText === 'C' || target.classList.contains('clear')) {
        clearCalculator();
        return;
    }

    if (target.classList.contains('number')) {
        inputDigit(target.innerText);
        return;
    }

    if (target.classList.contains('operator')) {
        handleOperation(target.innerText);
        return;
    }

    if (target.classList.contains('equals')) {
        handleOperation(operation);
        waitForNewNum = false;
        return;
    }
}

function updateDisplay() {
    display.textContent = displayNum;
}

function inputDigit(digit) {
    if (waitForNewNum === true) {
        displayNum = digit;
        waitForNewNum = false;
    } else {
        displayNum = displayNum === '0' ? digit : displayNum + digit;
    }
    updateDisplay();
}

function handleOperation(nextOperation) {
    const inputValue = parseFloat(displayNum);

    if (operation && waitForNewNum) {
        operation = nextOperation;
        return;
    }

    if (firstNum === null) {
        firstNum = inputValue;
    } else if (operation) {
        const result = operate[operation](firstNum, inputValue);
        
        if (operation === '/' && inputValue === 0) {
            displayNum = "Error";
            updateDisplay();
            clearCalculator();
            return;
        }

        displayNum = String(result);
        firstNum = result;
    }

    waitForNewNum = true;
    operation = nextOperation;
    updateDisplay();
}

function clearCalculator() {
    firstNum = null;
    operation = null;
    waitForNewNum = false;
    displayNum = '0';
    updateDisplay();
}

updateDisplay();
