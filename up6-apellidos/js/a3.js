"use strict";

// Lista de palabras en mayusculas y sin tildes
const PALABRAS = ["JAVASCRIPT", "NODO", "ARRAY", "FUNCION", "BUCLE",
                  "VARIABLE", "EVENTO", "OBJETO", "CONSOLA", "ELEMENTO"];

// Abecedario para crear el teclado
const ABC = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

// Numero de fallos con el que explota la bomba
const MAX_FALLOS = 6;

// Contador de letras falladas
let fallos = 0;

// Devuelve una palabra al azar de la lista
function elegirPalabra(lista) {
    // Posicion aleatoria entre 0 y la ultima del array
    const pos = Math.floor(Math.random() * lista.length);
    return lista[pos];
}

// Crea un span con un guion bajo por cada letra
function mostrarPalabra(palabra) {
    const contenedor = document.getElementById("palabra");
    for (let i = 0; i < palabra.length; i++) {
        const span = document.createElement("span");
        const texto = document.createTextNode("_");
        span.appendChild(texto);
        contenedor.appendChild(span);
    }
}

// Crea un boton por cada letra del abecedario
function crearTeclado() {
    const teclado = document.getElementById("teclado");
    for (let i = 0; i < ABC.length; i++) {
        const boton = document.createElement("button");
        boton.appendChild(document.createTextNode(ABC[i]));
        // Todos los botones usan la misma funcion
        boton.addEventListener("click", pulsar);
        teclado.appendChild(boton);
    }
}

// Crea n cables dentro de la lista de cables
function crearCables(n) {
    const cables = document.getElementById("cables");
    for (let i = 1; i <= n; i++) {
        const li = document.createElement("li");
        li.appendChild(document.createTextNode("Cable " + i));
        cables.appendChild(li);
    }
}

// Corta el cable que toca segun el numero de fallos
function cortarCable() {
    const cables = document.getElementById("cables").getElementsByTagName("li");
    // El cable 1 esta en la posicion 0
    const cable = cables[fallos - 1];
    cable.innerHTML = "Cable " + fallos + " cortado";
    cable.style.color = "red";
}

// Devuelve true si ya no queda ningun hueco sin descubrir
function hayGanado() {
    const huecos = document.getElementById("palabra").getElementsByTagName("span");
    for (let i = 0; i < huecos.length; i++) {
        if (huecos[i].innerHTML === "_") {
            return false;
        }
    }
    return true;
}

// Desactiva todos los botones del teclado
function bloquearTeclado() {
    const botones = document.getElementById("teclado").getElementsByTagName("button");
    for (let i = 0; i < botones.length; i++) {
        botones[i].disabled = true;
    }
}

// Devuelve un array con las posiciones donde esta la letra
function posiciones(palabra, letra) {
    const lista = [];
    for (let i = 0; i < palabra.length; i++) {
        if (palabra[i] === letra) {
            lista.push(i);
        }
    }
    return lista;
}

// Se ejecuta al pulsar una letra del teclado
function pulsar() {
    // this es el boton que se ha pulsado
    const letra = this.innerHTML;
    this.disabled = true;

    const pos = posiciones(palabra, letra);
    const mensaje = document.getElementById("mensaje");
    const huecos = document.getElementById("palabra").getElementsByTagName("span");

    if (pos.length > 0) {
        // Se escribe la letra en todos los huecos que le tocan
        for (let i = 0; i < pos.length; i++) {
            huecos[pos[i]].innerHTML = letra;
        }
        mensaje.innerHTML = "Bien: la " + letra + " esta en la palabra";
    } else {
        fallos++;
        cortarCable();
        mensaje.innerHTML = "La " + letra + " no esta. Cables que quedan: " + (MAX_FALLOS - fallos);
    }

    // Se mira como va la partida
    const estado = document.getElementById("estado");
    if (hayGanado()) {
        estado.innerHTML = "¡BOMBA DESACTIVADA!";
        estado.style.color = "green";
        bloquearTeclado();
    } else if (fallos === MAX_FALLOS) {
        estado.innerHTML = "¡BOOM! La palabra era " + palabra;
        estado.style.color = "red";
        // Se descubren todas las letras
        for (let i = 0; i < palabra.length; i++) {
            huecos[i].innerHTML = palabra[i];
        }
        bloquearTeclado();
    }
}

// Al cargar la pagina se elige la palabra y se pinta todo
const palabra = elegirPalabra(PALABRAS);
mostrarPalabra(palabra);
document.getElementById("estado").innerHTML =
    "La bomba se desactiva con una palabra de " + palabra.length + " letras";
crearCables(MAX_FALLOS);
crearTeclado();