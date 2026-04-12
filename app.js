// The main React functional component
function Calculator() {
    const [currentOperand, setCurrentOperand] = React.useState('0');
    const [previousOperand, setPreviousOperand] = React.useState('');
    const [operation, setOperation] = React.useState(null);

    // Handles numbers and decimal point
    const appendNumber = (number) => {
        if (currentOperand === 'Error') {
            setCurrentOperand(number);
            return;
        }
        if (number === '.' && currentOperand.includes('.')) return;
        if (currentOperand === '0' && number !== '.') {
            setCurrentOperand(number);
            return;
        }
        setCurrentOperand(currentOperand + number);
    };

    // Handles operation (+, -, *, /)
    const chooseOperation = (op) => {
        if (currentOperand === '' || currentOperand === 'Error') return;
        if (previousOperand !== '') {
            let value = compute();
            setPreviousOperand(value);
        } else {
            setPreviousOperand(currentOperand);
        }
        setOperation(op);
        setCurrentOperand('');
    };

    // Computes the result
    const compute = () => {
        let computation;
        const prev = parseFloat(previousOperand);
        const current = parseFloat(currentOperand);
        
        if (isNaN(prev) || isNaN(current)) return '';

        switch (operation) {
            case '+':
                computation = prev + current;
                break;
            case '-':
                computation = prev - current;
                break;
            case '×':
                computation = prev * current;
                break;
            case '÷':
                if (current === 0) return 'Error';
                computation = prev / current;
                break;
            default:
                return '';
        }
        return computation.toString();
    };

    // Equal button
    const getResult = () => {
        if (operation == null || currentOperand === '' || previousOperand === '') return;
        setCurrentOperand(compute());
        setOperation(null);
        setPreviousOperand('');
    };

    // Clear all
    const clear = () => {
        setCurrentOperand('0');
        setPreviousOperand('');
        setOperation(null);
    };

    // Delete last character
    const deleteNumber = () => {
        if (currentOperand.length === 1) {
            setCurrentOperand('0');
            return;
        }
        setCurrentOperand(currentOperand.slice(0, -1));
    };
    
    // Toggle sign (+/-)
    const toggleSign = () => {
        if (currentOperand === '0' || currentOperand === '' || currentOperand === 'Error') return;
        setCurrentOperand(currentOperand.startsWith('-') ? currentOperand.slice(1) : '-' + currentOperand);
    };
    
    // Percentage
    const percentage = () => {
        if (currentOperand === '' || currentOperand === 'Error') return;
        const value = parseFloat(currentOperand) / 100;
        setCurrentOperand(value.toString());
    }

    return (
        <div className="calculator">
            <div className="display">
                <div className="previous-operand">
                    {previousOperand} {operation}
                </div>
                <div className="current-operand">
                    {currentOperand || '0'}
                </div>
            </div>
            
            <div className="buttons">
                <button className="btn-action" onClick={clear}>AC</button>
                <button className="btn-action" onClick={toggleSign}>+/-</button>
                <button className="btn-action" onClick={percentage}>%</button>
                <button className="btn-operator" onClick={() => chooseOperation('÷')}>÷</button>

                <button onClick={() => appendNumber('7')}>7</button>
                <button onClick={() => appendNumber('8')}>8</button>
                <button onClick={() => appendNumber('9')}>9</button>
                <button className="btn-operator" onClick={() => chooseOperation('×')}>×</button>

                <button onClick={() => appendNumber('4')}>4</button>
                <button onClick={() => appendNumber('5')}>5</button>
                <button onClick={() => appendNumber('6')}>6</button>
                <button className="btn-operator" onClick={() => chooseOperation('-')}>-</button>

                <button onClick={() => appendNumber('1')}>1</button>
                <button onClick={() => appendNumber('2')}>2</button>
                <button onClick={() => appendNumber('3')}>3</button>
                <button className="btn-operator" onClick={() => chooseOperation('+')}>+</button>

                <button className="btn-zero" onClick={() => appendNumber('0')}>0</button>
                <button onClick={() => appendNumber('.')}>.</button>
                <button className="btn-operator" onClick={getResult}>=</button>
            </div>
        </div>
    );
}

// Render the application
const rootNode = document.getElementById('root');
const root = ReactDOM.createRoot(rootNode);
root.render(<Calculator />);
