'use client';

import { useState } from 'react';

export default function Calculator() {
  const [display, setDisplay] = useState('0');
  const [prevValue, setPrevValue] = useState(null);
  const [operator, setOperator] = useState(null);
  const [waitingForNewValue, setWaitingForNewValue] = useState(false);

  const handleNumber = (num) => {
    if (waitingForNewValue) {
      setDisplay(num.toString());
      setWaitingForNewValue(false);
    } else {
      setDisplay(display === '0' ? num.toString() : display + num);
    }
  };

  const handleDecimal = () => {
    if (waitingForNewValue) {
      setDisplay('0.');
      setWaitingForNewValue(false);
      return;
    }
    if (!display.includes('.')) {
      setDisplay(display + '.');
    }
  };

  const handleOperator = (op) => {
    const currentValue = parseFloat(display);

    if (prevValue === null) {
      setPrevValue(currentValue);
    } else if (operator) {
      const result = calculate(prevValue, currentValue, operator);
      setPrevValue(result);
      setDisplay(String(result));
    }

    setWaitingForNewValue(true);
    setOperator(op);
  };

  const calculate = (a, b, op) => {
    switch (op) {
      case '+': return a + b;
      case '-': return a - b;
      case '*': return a * b;
      case '/': return b !== 0 ? a / b : 'Error';
      default: return b;
    }
  };

  const handleEqual = () => {
    if (!operator || prevValue === null) return;

    const currentValue = parseFloat(display);
    const result = calculate(prevValue, currentValue, operator);

    setDisplay(String(result));
    setPrevValue(null);
    setOperator(null);
    setWaitingForNewValue(true);
  };

  const handleClear = () => {
    setDisplay('0');
    setPrevValue(null);
    setOperator(null);
    setWaitingForNewValue(false);
  };

  const handleToggleSign = () => {
    const value = parseFloat(display);
    if (value === 0) return;
    setDisplay(String(value * -1));
  };

  const handlePercent = () => {
    const value = parseFloat(display);
    setDisplay(String(value / 100));
  };

  return (
    <div className="calculator-container">
      <div className="display">
        <div className="prev-value">
          {prevValue !== null ? `${prevValue} ${operator || ''}` : ''}
        </div>
        {display}
      </div>
      <div className="keypad">
        <button className="btn clear" onClick={handleClear}>AC</button>
        <button className="btn" onClick={handleToggleSign}>+/-</button>
        <button className="btn" onClick={handlePercent}>%</button>
        <button className="btn operator" onClick={() => handleOperator('/')}>÷</button>

        <button className="btn" onClick={() => handleNumber(7)}>7</button>
        <button className="btn" onClick={() => handleNumber(8)}>8</button>
        <button className="btn" onClick={() => handleNumber(9)}>9</button>
        <button className="btn operator" onClick={() => handleOperator('*')}>×</button>

        <button className="btn" onClick={() => handleNumber(4)}>4</button>
        <button className="btn" onClick={() => handleNumber(5)}>5</button>
        <button className="btn" onClick={() => handleNumber(6)}>6</button>
        <button className="btn operator" onClick={() => handleOperator('-')}>-</button>

        <button className="btn" onClick={() => handleNumber(1)}>1</button>
        <button className="btn" onClick={() => handleNumber(2)}>2</button>
        <button className="btn" onClick={() => handleNumber(3)}>3</button>
        <button className="btn operator" onClick={() => handleOperator('+')}>+</button>

        <button className="btn zero" onClick={() => handleNumber(0)}>0</button>
        <button className="btn" onClick={handleDecimal}>.</button>
        <button className="btn equal" onClick={handleEqual}>=</button>
      </div>
    </div>
  );
}
