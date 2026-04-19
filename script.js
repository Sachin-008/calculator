const display = document.getElementById('display');
const buttons = document.querySelectorAll('.btn');

let currentInput = '';
let operator = '';
let previousInput = '';

buttons.forEach(button => {
    button.addEventListener('click', () => {
        const value = button.textContent;

        if (button.classList.contains('number') || button.classList.contains('operator') || value === '.') {
            currentInput += value;
            display.value = currentInput;
        } else if (button.classList.contains('function')) {
            handleFunction(value);
        } else if (value === '=') {
            calculate();
        } else if (value === 'C') {
            clear();
        }
    });
});

function handleFunction(func) {
    let result;
    const num = parseFloat(currentInput);
    switch (func) {
        case 'sqrt':
            result = Math.sqrt(num);
            break;
        case 'sin':
            result = Math.sin(num * Math.PI / 180);
            break;
        case 'cos':
            result = Math.cos(num * Math.PI / 180);
            break;
        case 'tan':
            result = Math.tan(num * Math.PI / 180);
            break;
        case 'log':
            result = Math.log10(num);
            break;
        default:
            return;
    }
    display.value = result;
    currentInput = result.toString();
}

function calculate() {
    try {
        let expression = currentInput.replace(/\^/g, '**');
        let result = eval(expression);
        display.value = result;
        currentInput = result.toString();
    } catch (error) {
        display.value = 'Error';
        currentInput = '';
    }
}

function clear() {
    currentInput = '';
    operator = '';
    previousInput = '';
    display.value = '';
}

document.addEventListener('keydown', (event) => {
    const key = event.key;
    if (key >= '0' && key <= '9') {
        currentInput += key;
        display.value = currentInput;
    } else if (key === '+' || key === '-' || key === '*' || key === '/' || key === '(' || key === ')' || key === '^') {
        currentInput += key;
        display.value = currentInput;
    } else if (key === '.') {
        currentInput += key;
        display.value = currentInput;
    } else if (key === 'Enter' || key === '=') {
        event.preventDefault();
        calculate();
    } else if (key === 'Escape' || key === 'c' || key === 'C') {
        clear();
    } else if (key === 'Backspace') {
        currentInput = currentInput.slice(0, -1);
        display.value = currentInput;
    }
});