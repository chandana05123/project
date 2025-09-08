// Variables
const nameInput = document.getElementById('nameInput');
const greetBtn = document.getElementById('greetBtn');
const bgBtn = document.getElementById('bgBtn');
const showNumbersBtn = document.getElementById('showNumbersBtn');
const toggleInfoBtn = document.getElementById('toggleInfoBtn');
const message = document.getElementById('message');
const numbersDiv = document.getElementById('numbers');
const info = document.getElementById('info');

let bgIndex = 0;
const colors = ['#f7f7f9', '#fff1f0', '#eafff0', '#e8f0ff'];

// Functions
function greetUser() {
  const name = nameInput.value.trim();
  if (name === '') {
    message.innerText = 'Hello, stranger! Please type your name above.';
  } else {
    message.innerText = `Hello, ${name}! Nice to meet you.`;
  }
  console.log('Greeted:', name || 'stranger');
}

function changeBackground() {
  bgIndex = (bgIndex + 1) % colors.length;
  document.body.style.background = colors[bgIndex];
  console.log('Background changed to', colors[bgIndex]);
}

function printNumbers() {
  numbersDiv.innerHTML = '';
  for (let i = 1; i <= 10; i++) {
    const p = document.createElement('p');
    p.innerText = 'Number: ' + i;
    numbersDiv.appendChild(p);
  }
  console.log('Printed numbers 1-10');
}

function toggleInfo() {
  if (info.style.display === 'none' || info.style.display === '') {
    info.style.display = 'block';
    toggleInfoBtn.innerText = 'Hide info';
  } else {
    info.style.display = 'none';
    toggleInfoBtn.innerText = 'Show info';
  }
}

// Event listeners (events)
greetBtn.addEventListener('click', greetUser);
bgBtn.addEventListener('click', changeBackground);
showNumbersBtn.addEventListener('click', printNumbers);
toggleInfoBtn.addEventListener('click', toggleInfo);

// small demonstration on page load
console.log('Script loaded — try the buttons above!');
