const wordElement = document.getElementById('word');
const wrongLettersElement = document.getElementById('wrong-letters');
const livesElement = document.getElementById('lives');
const messageElement = document.getElementById('message');
const keyboardElement = document.getElementById('keyboard');

const words = [
    // Animales
    { palabra: 'perro', pista: 'Animal' },
    { palabra: 'gato', pista: 'Animal' },
    { palabra: 'elefante', pista: 'Animal' },
    { palabra: 'jirafa', pista: 'Animal' },
    { palabra: 'leon', pista: 'Animal' },
    { palabra: 'tigre', pista: 'Animal' },
    { palabra: 'zorro', pista: 'Animal' },
    { palabra: 'lobo', pista: 'Animal' },
    { palabra: 'oso', pista: 'Animal' },
    { palabra: 'panda', pista: 'Animal' },

    // Flores
    { palabra: 'rosa', pista: 'Flor' },
    { palabra: 'lirio', pista: 'Flor' },
    { palabra: 'orquidea', pista: 'Flor' },
    { palabra: 'tulipan', pista: 'Flor' },
    { palabra: 'girasol', pista: 'Flor' },

    // Transportes
    { palabra: 'auto', pista: 'Transporte' },
    { palabra: 'bicicleta', pista: 'Transporte' },
    { palabra: 'avion', pista: 'Transporte' },
    { palabra: 'barco', pista: 'Transporte' },
    { palabra: 'tren', pista: 'Transporte' },
    { palabra: 'autobus', pista: 'Transporte' },
    { palabra: 'helicoptero', pista: 'Transporte' },

    // Comidas
    { palabra: 'pizza', pista: 'Comida' },
    { palabra: 'sushi', pista: 'Comida' },
    { palabra: 'ensalada', pista: 'Comida' },
    { palabra: 'taco', pista: 'Comida' },
    { palabra: 'helado', pista: 'Comida' },
    { palabra: 'queso', pista: 'Comida' },
    { palabra: 'arroz', pista: 'Comida' },

    // Frutas
    { palabra: 'manzana', pista: 'Fruta' },
    { palabra: 'platano', pista: 'Fruta' },
    { palabra: 'uvas', pista: 'Fruta' },
    { palabra: 'pera', pista: 'Fruta' },
    { palabra: 'melon', pista: 'Fruta' },

    // Colores
    { palabra: 'rojo', pista: 'Color' },
    { palabra: 'azul', pista: 'Color' },
    { palabra: 'verde', pista: 'Color' },
    { palabra: 'amarillo', pista: 'Color' },
    { palabra: 'morado', pista: 'Color' },
    { palabra: 'negro', pista: 'Color' },
    { palabra: 'blanco', pista: 'Color' },
];
let selectedEntry = words[Math.floor(Math.random() * words.length)];
let selectedWord = selectedEntry.palabra;
let selectedHint = selectedEntry.pista;

let correctLetters = [];
let wrongLetters = [];
let lives = 6;


// Renderiza la palabra con guiones y letras correctas
function displayWord() {
    wordElement.innerHTML = selectedWord
        .split('')
        .map(letter => (correctLetters.includes(letter) ? letter : '_'))
        .join(' ');
    
    if (!wordElement.innerText.includes('_')) {
        messageElement.textContent = '¡Ganaste! 🎉';
        disableKeyboard();
        document.getElementById('restart-btn').style.display = 'inline-block';
    }
}

// Maneja letras incorrectas
function updateWrongLetters() {
    wrongLettersElement.textContent = wrongLetters.join(', ');
    livesElement.textContent = lives;
    drawHangman();

    if (lives === 0) {
        messageElement.textContent = '¡Perdiste! 😢, la palabra era: ' + selectedWord;
        disableKeyboard();
        document.getElementById('restart-btn').style.display = 'inline-block';
    }
}

// Dibuja el ahorcado
function drawHangman() {
    const parts = document.querySelectorAll('.figure div');
    parts.forEach((part, index) => {
        if (index < 6 - lives) {
            part.style.display = 'block';
        } else {
            part.style.display = 'none';
        }
    });
}

// Maneja eventos del teclado virtual
function handleKeyClick(event) {
    const letter = event.target.textContent;
    event.target.disabled = true;

    if (selectedWord.includes(letter)) {
        correctLetters.push(letter);
        displayWord();
    } else {
        wrongLetters.push(letter);
        lives--;
        updateWrongLetters();
    }
}

// Desactiva el teclado al finalizar el juego
function disableKeyboard() {
    const buttons = keyboardElement.querySelectorAll('button');
    buttons.forEach(button => (button.disabled = true));
}

// Crea el teclado virtual
function createKeyboard() {
    const alphabet = 'abcdefghijklmnopqrstuvwxyz';
    keyboardElement.innerHTML = '';
    alphabet.split('').forEach(letter => {
        const button = document.createElement('button');
        button.textContent = letter;
        button.addEventListener('click', handleKeyClick);
        keyboardElement.appendChild(button);
    });
}
document.getElementById('restart-btn').addEventListener('click', () => {
    // Reiniciar el estado del juego
    selectedEntry = words[Math.floor(Math.random() * words.length)];
    selectedWord = selectedEntry.palabra;
    selectedHint = selectedEntry.pista;
    correctLetters = [];
    wrongLetters = [];
    lives = 6;

    // Limpiar la UI
    wordElement.innerHTML = '';
    wrongLettersElement.textContent = '';
    messageElement.textContent = '';
    document.getElementById('restart-btn').style.display = 'none';
    document.getElementById('hint').textContent = 'Pista: ' + selectedHint;

    // Restaurar juego
    displayWord();
    updateWrongLetters();
    createKeyboard();
});
// Inicializa el juego
function init() {
    displayWord();
    updateWrongLetters();
    createKeyboard();
    
    document.getElementById('hint').textContent = 'Pista: ' + selectedHint;
    
}

init();