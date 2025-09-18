(() => {

const difficulties = {
    leicht: { min: 1, max: 20, tries: 7, veryFar: 10, far: 5, close: 2 },
    mittel: { min: 1, max: 50, tries: 8, veryFar: 20, far: 10, close: 4 },
    schwer: { min: 1, max: 100, tries: 10, veryFar: 40, far: 20, close: 8 }
};


const submitBtn = document.getElementById('submit');
const guessIn = document.getElementById('guess');
const restartBtn = document.getElementById('restart');
const difficultySel = document.getElementById('difficulty');
const triesEl = document.getElementById('tries');
const historyEl = document.getElementById('history');
const messageEl = document.getElementById('message');
const modal = document.getElementById('modal');
const modalTitle = document.getElementById('modal-title');
const modalText = document.getElementById('modal-text');
const tryAgainBtn = document.getElementById('try-again');
const closeBtn = document.getElementById('close');
const diffEl = document.getElementById('diff');
const rangeEl = document.getElementById('range');


let secret, triesLeft, min, max, veryFar, far, close;


function initGame(difficulty) {
    const d = difficulties[difficulty] || difficulties.mittel;
    min = d.min;
    max = d.max;
    veryFar = d.veryFar;
    far = d.far;
    close = d.close;
    triesLeft = d.tries;
    secret = Math.floor(Math.random() * (max - min + 1)) + min;
    triesEl.textContent = triesLeft;
    historyEl.innerHTML = '';
    setMessage(`Errate die Zahl zwischen ${min} und ${max}.`);
    guessIn.value = '';
    guessIn.focus();
    closeModal();
    diffEl.textContent = difficulty.charAt(0).toUpperCase() + difficulty.slice(1);
    rangeEl.textContent = `${min} — ${max}`;
}


function setMessage(msg) {
    messageEl.textContent = msg;
}


function addHistory(guess, dist, note) {
    const li = document.createElement('li');
    li.textContent = `Tipp: ${guess} (${note})`;
    historyEl.appendChild(li);
}


function evaluate(val) {
    const guess = Number(val);
    if (isNaN(guess) || guess < min || guess > max) {
        setMessage(`Bitte gib eine Zahl zwischen ${min} und ${max} ein.`);
        return;
    }
    const dist = Math.abs(guess - secret);
    let note = '';
    if (dist === 0) {
        note = 'genau richtig';
        addHistory(guess, dist, note);
        finish(true);
        return;
    }
    if (dist >= veryFar) {
        note = 'sehr weit entfernt';
        setMessage('Sehr weit weg — großer Unterschied.');
    } else if (dist >= far) {
        note = 'weit entfernt';
        setMessage('Weit weg, aber du bewegst dich in die richtige Richtung.');
    } else if (dist > close) {
        note = (guess < secret) ? 'etwas zu niedrig' : 'etwas zu hoch';
        setMessage(note === 'etwas zu niedrig' ? 'Etwas zu niedrig — etwas erhöhen.' : 'Etwas zu hoch — etwas reduzieren.');
    } else { // dist <= close
        note = 'sehr nah';
        setMessage('Sehr nah! Fast geschafft — noch ein Versuch.');
    }
    addHistory(guess, dist, note);
    triesLeft -= 1;
    triesEl.textContent = triesLeft;
    if (triesLeft <= 0) { finish(false); }
}


function finish(won) {
    if (won) {
        modalTitle.textContent = 'Gewonnen!';
        modalText.textContent = `Du hast die Zahl ${secret} erraten. Verbleibende Versuche: ${triesLeft}. Möchtest du nochmals spielen?`;
    } else {
        modalTitle.textContent = 'Verloren';
        modalText.textContent = `Die Zahl war ${secret}. Möchtest du nochmals spielen?`;
    }
    openModal();
}


function openModal() { modal.classList.remove('hidden'); }
function closeModal() { modal.classList.add('hidden'); }


submitBtn.addEventListener('click', () => { evaluate(guessIn.value); guessIn.value = ''; guessIn.focus(); });
guessIn.addEventListener('keydown', (e) => { if (e.key === 'Enter') { evaluate(guessIn.value); guessIn.value = ''; } });
restartBtn.addEventListener('click', () => { initGame(difficultySel.value); });
difficultySel.addEventListener('change', (e) => { initGame(e.target.value); });
tryAgainBtn.addEventListener('click', () => { initGame(difficultySel.value); closeModal(); });
closeBtn.addEventListener('click', () => { closeModal(); });


initGame('mittel');

})();