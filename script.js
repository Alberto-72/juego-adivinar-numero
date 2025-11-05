// Genera un número aleatorio entre 1 y 100
let randomNumber = Math.floor(Math.random() * 100) + 1;
let attempts = 10;
const maxAttempts = 10;

// Selecciona los elementos del DOM
const guessInput = document.getElementById('guessInput');
const checkButton = document.getElementById('checkButton');
const message = document.getElementById('message');
const attemptsSpan = document.getElementById('attempts');
const resetButton = document.getElementById('resetButton');

// Función principal para verificar el intento
function checkGuess() {
    // Convierte el valor del input a un número
    const userGuess = Number(guessInput.value); 
    
    // Validación básica
    if (isNaN(userGuess) || userGuess < 1 || userGuess > 100) {
        message.textContent = 'Por favor, introduce un número válido entre 1 y 100.';
        return;
    }

    attempts--; // Reduce el número de intentos
    attemptsSpan.textContent = attempts; // Actualiza el contador en la vista

    if (userGuess === randomNumber) {
        // El usuario adivinó
        message.textContent = `🎉 ¡Felicidades! Adivinaste el número ${randomNumber} 🎉`;
        message.style.color = 'green';
        gameOver(true);
    } else if (attempts === 0) {
        // Se acabaron los intentos
        message.textContent = `😢 ¡Perdiste! El número era ${randomNumber}.`;
        message.style.color = 'red';
        gameOver(false);
    } else if (userGuess < randomNumber) {
        // El intento es bajo
        message.textContent = 'El número es muy bajo. ¡Intenta de nuevo!';
        message.style.color = 'orange';
    } else {
        // El intento es alto
        message.textContent = 'El número es muy alto. ¡Intenta de nuevo!';
        message.style.color = 'orange';
    }

    guessInput.value = ''; // Limpia el input para el siguiente intento
    guessInput.focus();
}

// Función para terminar el juego (ganar o perder)
function gameOver(won) {
    checkButton.disabled = true;
    guessInput.disabled = true;
    resetButton.style.display = 'block'; // Muestra el botón de reinicio
}

// Función para reiniciar el juego
function resetGame() {
    attempts = maxAttempts;
    randomNumber = Math.floor(Math.random() * 100) + 1; // Nuevo número aleatorio

    // Restablece la interfaz
    attemptsSpan.textContent = attempts;
    message.textContent = '';
    message.style.color = '#333';
    guessInput.value = '';
    
    // Habilita los controles
    checkButton.disabled = false;
    guessInput.disabled = false;
    resetButton.style.display = 'none';
    guessInput.focus();
}

// Asigna las funciones a los eventos de los botones
checkButton.addEventListener('click', checkGuess);
resetButton.addEventListener('click', resetGame);