const palabras = ["queso", "leche", "huevos", "jamon", "cereales", "gelatina"];

const formulario = document.getElementById("form-game");
const palabraEscondida = document.getElementById("palabra-escondida");
const inputText = document.getElementById("input-text");
const btnRandom = document.getElementById("random-btn");
const tries = document.getElementById("tries");
const mistakes = document.getElementById("mistakes");
const mensaje = document.getElementById("mensaje");
const btnVerify = document.getElementById("btn-verify")

let palabraActual = "";
let letraPalabra = [];
let palabraAdivinada = [];
let contadorIntentos = 0;
let letrasIncorrectas = [];

function randomWord () {
    palabraActual = palabras[Math.floor(Math.random() * palabras.length)];
    console.log(palabraActual);

    letraPalabra = palabraActual.split("");
    palabraAdivinada = Array(letraPalabra.length).fill("_");
    contadorIntentos = 0;
    letrasIncorrectas = [];

    palabraEscondida.innerHTML = palabraAdivinada.join(" ");
    tries.innerHTML = "Tries: 0 / 6";
	mistakes.innerHTML = "Mistakes: -";
	mensaje.innerHTML = "";
	inputText.disabled = false;
}

formulario.addEventListener("submit", (event) => {
    event.preventDefault();
    const inputLetra = inputText.value;

    if(letraPalabra.includes(inputLetra)) {
        letraPalabra.forEach((l, index) => {
            if (l === inputLetra) {
			palabraAdivinada[index] = inputLetra;
            }
        }) 
    mensaje.innerHTML = 'Bien :D';
} else {
    
    if (!letrasIncorrectas.includes(inputLetra)) {
        letrasIncorrectas.push(inputLetra);
        mistakes.innerHTML = "Mistakes: " + letrasIncorrectas.join(", ");
    }

    contadorIntentos++
    mensaje.innerHTML = "Mal ahí :("
}
    palabraEscondida.innerHTML = palabraAdivinada.join(' ');
	tries.innerHTML = "Tries: " + contadorIntentos + "/6";
	inputText.value = '';

    if (contadorIntentos >= 6) {
		mensaje.innerHTML = `💀 Game Over! La palabra era: ${palabraActual}`;
		inputText.disabled = true;
        btnVerify.disabled =true;
	}

    if (palabraAdivinada.join('') === letraPalabra.join('')) {
	    mensaje.innerHTML = '🎉 ¡Ganaste!';
	    inputText.disabled = true;
        btnVerify.disabled =true;
	}
})

randomWord();

btnRandom.addEventListener("click", randomWord)