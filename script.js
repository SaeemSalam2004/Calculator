document.addEventListener('DOMContentLoaded', () => {
    const display = document.getElementById('display');
    const buttons = document.querySelectorAll('.buttons button');
    let currentInput = '';
    let result = '';

    buttons.forEach(button => {
        button.addEventListener('click', () => {
            const value = button.getAttribute('data-value');

            if (value === 'C') {
                // Clear all
                currentInput = '';
                result = '';
                display.value = '';
            } else if (value === '=') {
                try {
                    // Evaluate the expression string
                    // Note: 'eval()' is generally avoided in production for security, but is used here for simplicity in a basic calculator.
                    result = eval(currentInput); 
                    display.value = result;
                    currentInput = String(result); // Set result as new input for chained operations
                } catch (e) {
                    display.value = 'Error';
                    currentInput = '';
                }
            } else if (value === 'backspace') {
                // Remove the last character
                currentInput = currentInput.slice(0, -1);
                display.value = currentInput;
            } else {
                // Append the button value to the input string
                currentInput += value;
                display.value = currentInput;
            }
        });
    });
});