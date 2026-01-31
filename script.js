let secretNumber = Math.floor(Math.random() * 100) + 1;
let attempts = [];
let timeLeft = 45;
let gameOver = false;

const input = document.getElementById("guess");
const button = document.getElementById("btn");
const message = document.getElementById("message");
const history = document.getElementById("history");
const timer = document.getElementById("timer");
const game = document.getElementById("game");

const countdown = setInterval(() => {
    if (timeLeft > 0) {
        timeLeft--;
        timer.textContent = `⏳ Tiempo: ${timeLeft}s`;
    } else {
        clearInterval(countdown);
        endGame(false);
    }
}, 1000);

function checkNumber() {
    if (gameOver) return;

    const userNumber = Number(input.value);

    if (!userNumber || userNumber < 1 || userNumber > 100) {
        message.textContent = "⚠️ Ingresa un número válido (1-100)";
        return;
    }

    const distance = Math.abs(secretNumber - userNumber);

    attempts.push(userNumber);
    history.textContent = "Intentos previos: " + attempts.join(" - ");

    game.className = "";

    if (distance === 0) {
        message.textContent = "🏆 ¡GANASTE!";
        game.classList.add("win");
        endGame(true);
    } 
    else if (distance <= 5) {
        message.textContent = "🔥 ¡MUY CALIENTE!";
        game.classList.add("hot");
    } 
    else if (distance <= 15) {
        message.textContent = "🟡 Tibio...";
        game.classList.add("warm");
    } 
    else {
        message.textContent = "❄️ Frío...";
        game.classList.add("cold");
    }

    input.value = "";
    input.focus();
}

function endGame(win) {
    gameOver = true;
    input.disabled = true;
    button.disabled = true;

    if (!win) {
        message.textContent = `☠️ ¡Tiempo Agotado! El número era ${secretNumber}`;
        game.className = "hot";
    }
}

button.addEventListener("click", checkNumber);
input.addEventListener("keypress", e => {
    if (e.key === "Enter") checkNumber();
});
