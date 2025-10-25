class Calculator {
    constructor() {
        this.display = document.getElementById('display');
        this.currentInput = '0';
        this.previousInput = '';
        this.operator = '';
        this.waitingForOperand = false;
        this.shouldResetDisplay = false;
    }

    updateDisplay() {
        this.display.textContent = this.currentInput;
        this.display.classList.remove('error');
    }

    clearDisplay() {
        this.currentInput = '0';
        this.previousInput = '';
        this.operator = '';
        this.waitingForOperand = false;
        this.shouldResetDisplay = false;
        this.updateDisplay();
    }

    clearEntry() {
        this.currentInput = '0';
        this.updateDisplay();
    }

    backspace() {
        if (this.currentInput.length > 1) {
            this.currentInput = this.currentInput.slice(0, -1);
        } else {
            this.currentInput = '0';
        }
        this.updateDisplay();
    }

    appendNumber(number) {
        if (this.shouldResetDisplay) {
            this.currentInput = number;
            this.shouldResetDisplay = false;
        } else {
            this.currentInput = this.currentInput === '0' ? number : this.currentInput + number;
        }
        this.waitingForOperand = false;
        this.updateDisplay();
    }

    appendDecimal() {
        if (this.shouldResetDisplay) {
            this.currentInput = '0.';
            this.shouldResetDisplay = false;
        } else if (this.currentInput.indexOf('.') === -1) {
            this.currentInput += '.';
        }
        this.waitingForOperand = false;
        this.updateDisplay();
    }

    appendOperator(nextOperator) {
        const inputValue = parseFloat(this.currentInput);

        if (this.previousInput === '') {
            this.previousInput = inputValue;
        } else if (this.operator) {
            const currentValue = this.previousInput || 0;
            const newValue = this.performCalculation();

            this.currentInput = String(newValue);
            this.previousInput = newValue;
            this.updateDisplay();
        }

        this.waitingForOperand = true;
        this.operator = nextOperator;
    }

    performCalculation() {
        const prev = parseFloat(this.previousInput);
        const current = parseFloat(this.currentInput);

        if (isNaN(prev) || isNaN(current)) return current;

        switch (this.operator) {
            case '+':
                return prev + current;
            case '-':
                return prev - current;
            case '*':
                return prev * current;
            case '/':
                if (current === 0) {
                    this.showError('Cannot divide by zero');
                    return prev;
                }
                return prev / current;
            default:
                return current;
        }
    }

    calculate() {
        const inputValue = parseFloat(this.currentInput);

        if (this.previousInput !== '' && this.operator) {
            const newValue = this.performCalculation();
            this.currentInput = String(newValue);
            this.previousInput = '';
            this.operator = '';
            this.waitingForOperand = true;
            this.shouldResetDisplay = true;
            this.updateDisplay();
        }
    }

    // Advanced functions
    square() {
        const value = parseFloat(this.currentInput);
        if (isNaN(value)) {
            this.showError('Invalid input');
            return;
        }
        this.currentInput = String(value * value);
        this.shouldResetDisplay = true;
        this.updateDisplay();
    }

    squareRoot() {
        const value = parseFloat(this.currentInput);
        if (isNaN(value)) {
            this.showError('Invalid input');
            return;
        }
        if (value < 0) {
            this.showError('Cannot calculate square root of negative number');
            return;
        }
        this.currentInput = String(Math.sqrt(value));
        this.shouldResetDisplay = true;
        this.updateDisplay();
    }

    percentage() {
        const value = parseFloat(this.currentInput);
        if (isNaN(value)) {
            this.showError('Invalid input');
            return;
        }
        this.currentInput = String(value / 100);
        this.shouldResetDisplay = true;
        this.updateDisplay();
    }

    reciprocal() {
        const value = parseFloat(this.currentInput);
        if (isNaN(value)) {
            this.showError('Invalid input');
            return;
        }
        if (value === 0) {
            this.showError('Cannot divide by zero');
            return;
        }
        this.currentInput = String(1 / value);
        this.shouldResetDisplay = true;
        this.updateDisplay();
    }

    showError(message) {
        this.display.textContent = 'Error';
        this.display.classList.add('error');
        this.currentInput = '0';
        this.previousInput = '';
        this.operator = '';
        this.waitingForOperand = false;
        this.shouldResetDisplay = true;
        
        // Remove error state after 2 seconds
        setTimeout(() => {
            this.display.classList.remove('error');
            this.updateDisplay();
        }, 2000);
    }

    addButtonPressAnimation(button) {
        button.classList.add('pressed');
        setTimeout(() => {
            button.classList.remove('pressed');
        }, 100);
    }
}

// Initialize calculator
const calc = new Calculator();

// Global functions for HTML onclick events
function appendNumber(number) {
    const button = event.target;
    calc.addButtonPressAnimation(button);
    calc.appendNumber(number);
}

function appendOperator(operator) {
    const button = event.target;
    calc.addButtonPressAnimation(button);
    calc.appendOperator(operator);
}

function appendDecimal() {
    const button = event.target;
    calc.addButtonPressAnimation(button);
    calc.appendDecimal();
}

function calculate() {
    const button = event.target;
    calc.addButtonPressAnimation(button);
    calc.calculate();
}

function clearAll() {
    const button = event.target;
    calc.addButtonPressAnimation(button);
    calc.clearDisplay();
}

function clearEntry() {
    const button = event.target;
    calc.addButtonPressAnimation(button);
    calc.clearEntry();
}

function backspace() {
    const button = event.target;
    calc.addButtonPressAnimation(button);
    calc.backspace();
}

function square() {
    const button = event.target;
    calc.addButtonPressAnimation(button);
    calc.square();
}

function squareRoot() {
    const button = event.target;
    calc.addButtonPressAnimation(button);
    calc.squareRoot();
}

function percentage() {
    const button = event.target;
    calc.addButtonPressAnimation(button);
    calc.percentage();
}

function reciprocal() {
    const button = event.target;
    calc.addButtonPressAnimation(button);
    calc.reciprocal();
}

// Keyboard support
document.addEventListener('keydown', function(event) {
    const key = event.key;
    
    // Prevent default behavior for calculator keys
    if ('0123456789+-*/.=Enter'.includes(key) || key === 'Backspace' || key === 'Escape') {
        event.preventDefault();
    }
    
    // Number keys
    if ('0123456789'.includes(key)) {
        const button = document.querySelector(`button[onclick="appendNumber('${key}')"]`);
        if (button) {
            calc.addButtonPressAnimation(button);
            calc.appendNumber(key);
        }
    }
    
    // Operator keys
    if (key === '+') {
        const button = document.querySelector('button[onclick="appendOperator(\'+\')"]');
        if (button) {
            calc.addButtonPressAnimation(button);
            calc.appendOperator('+');
        }
    }
    if (key === '-') {
        const button = document.querySelector('button[onclick="appendOperator(\'-\')"]');
        if (button) {
            calc.addButtonPressAnimation(button);
            calc.appendOperator('-');
        }
    }
    if (key === '*') {
        const button = document.querySelector('button[onclick="appendOperator(\'*\')"]');
        if (button) {
            calc.addButtonPressAnimation(button);
            calc.appendOperator('*');
        }
    }
    if (key === '/') {
        const button = document.querySelector('button[onclick="appendOperator(\'/\')"]');
        if (button) {
            calc.addButtonPressAnimation(button);
            calc.appendOperator('/');
        }
    }
    
    // Decimal point
    if (key === '.') {
        const button = document.querySelector('button[onclick="appendDecimal()"]');
        if (button) {
            calc.addButtonPressAnimation(button);
            calc.appendDecimal();
        }
    }
    
    // Equals
    if (key === '=' || key === 'Enter') {
        const button = document.querySelector('button[onclick="calculate()"]');
        if (button) {
            calc.addButtonPressAnimation(button);
            calc.calculate();
        }
    }
    
    // Clear
    if (key === 'Escape' || key === 'c' || key === 'C') {
        const button = document.querySelector('button[onclick="clearAll()"]');
        if (button) {
            calc.addButtonPressAnimation(button);
            calc.clearDisplay();
        }
    }
    
    // Backspace
    if (key === 'Backspace') {
        const button = document.querySelector('button[onclick="backspace()"]');
        if (button) {
            calc.addButtonPressAnimation(button);
            calc.backspace();
        }
    }
});
