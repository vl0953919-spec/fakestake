// --- Juegos ---
function playSlots() {
  const symbols = ['🍒','🍋','🔔','💎','7️⃣'];
  let result = Array(3).fill().map(() => symbols[Math.floor(Math.random()*symbols.length)]).join(' ');
  document.getElementById('slots-output').textContent = result;
}
function playRoulette() {
  let num = Math.floor(Math.random() * 37);
  document.getElementById('roulette-output').textContent = '🎯 ' + num;
}
function playCards() {
  const cards = ['🂡','🂢','🂣','🂤','🂥','🂦','🂧','🂨','🂩','🂪','🂫','🂭','🂮'];
  document.getElementById('cards-output').textContent = cards[Math.floor(Math.random()*cards.length)];
}
function playDice() {
  let roll = Math.floor(Math.random()*6)+1;
  document.getElementById('dice-output').textContent = '🎲 ' + roll;
}
function playCoin() {
  let res = Math.random() < 0.5 ? '🪙 Cara' : '🪙 Sello';
  document.getElementById('coin-output').textContent = res;
}
function playCrash() {
  const output = document.getElementById('crash-output');
  let multiplier = 1.00;
  output.textContent = '🚀 ' + multiplier.toFixed(2) + 'x';
  let crash = Math.random() * 5 + 1.5;
  const interval = setInterval(() => {
    multiplier += 0.1;
    output.textContent = '🚀 ' + multiplier.toFixed(2) + 'x';
    if(multiplier >= crash) {
      output.textContent = '💥 Crash en ' + multiplier.toFixed(2) + 'x';
      clearInterval(interval);
    }
  }, 200);
}
function playBlackjack() {
  const cards = [1,2,3,4,5,6,7,8,9,10,10,10,11];
  let hand = [cards[Math.floor(Math.random()*cards.length)], cards[Math.floor(Math.random()*cards.length)]];
  let sum = hand.reduce((a,b)=>a+b,0);
  document.getElementById('blackjack-output').textContent = '🂡🂱 Total: ' + sum;
}

// --- Pago ---
const form = document.getElementById('payment-form');
if(form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const msg = document.getElementById('message');
    msg.classList.remove('hidden');
    msg.innerHTML = '<h2>✅ Gracias por su compra</h2>';
    setTimeout(()=>{
      msg.innerHTML = '<div class="alert">⚠️ Has caído en una simulación educativa.<br><button onclick="window.location.href='info.html'">Más información</button></div>';
    }, 2000);
  });
}
