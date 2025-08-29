// Terminal-based calculator using readline-sync
const readlineSync = require('readline-sync');

const VALID_OPS = new Set(['+', '-', '*', '/']);

function getOperation() {
  while (true) {
    const op = readlineSync.question('What operation would you like to perform? (+, -, *, /): ').trim();
    if (VALID_OPS.has(op)) return op;
    console.log('That is not a valid operation');
  }
}

function getNumber(prompt) {
  while (true) {
    const input = readlineSync.question(prompt).trim();
    const num = Number(input);
    if (Number.isFinite(num)) return num;
    console.log('This is not a number');
  }
}

function calculate(op, num1, num2) {
  switch (op) {
    case '+': return num1 + num2;
    case '-': return num1 - num2;
    case '*': return num1 * num2;
    case '/': return num1 / num2; // divide-by-zero handled before calling
    default: throw new Error('Unknown operation');
  }
}


function parseInlineOperation(input) {
  // Accepts formats like '6 / 6', '5 * 3', etc.
  const match = input.match(/^\s*(-?\d+(?:\.\d+)?)\s*([+\-*/])\s*(-?\d+(?:\.\d+)?)\s*$/);
  if (!match) return null;
  const num1 = Number(match[1]);
  const op = match[2];
  const num2 = Number(match[3]);
  if (!VALID_OPS.has(op) || !Number.isFinite(num1) || !Number.isFinite(num2)) return null;
  if (op === '/' && num2 === 0) {
    console.log('Cannot divide by zero');
    return null;
  }
  return { op, num1, num2 };
}

function main() {
  while (true) {
    const inline = readlineSync.question('Enter an operation (e.g., 6 / 6) or press Enter to use step-by-step mode: ').trim();
    let op, num1, num2;
    if (inline) {
      const parsed = parseInlineOperation(inline);
      if (!parsed) {
        console.log('Invalid format. Please try again.');
        continue;
      }
      ({ op, num1, num2 } = parsed);
    } else {
      op = getOperation();
      num1 = getNumber('Please enter the first number: ');
      while (true) {
        num2 = getNumber('Please enter the second number: ');
        if (op === '/' && num2 === 0) {
          console.log('Cannot divide by zero');
        } else {
          break;
        }
      }
    }
    const result = calculate(op, num1, num2);
    console.log(`The result is: ${result}`);
    const again = readlineSync.question('Do you want to calculate again? (y/n): ').trim().toLowerCase();
    if (again !== 'y') {
      console.log('Goodbye!');
      break;
    }
  }
}

main();