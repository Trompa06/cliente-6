"use strict";

// Lista de palabras en mayusculas y sin tildes
const PALABRAS = ["JAVASCRIPT", "NODO", "ARRAY", "FUNCION", "BUCLE",
                  "VARIABLE", "EVENTO", "OBJETO", "CONSOLA", "ELEMENTO"];

// Abecedario para crear el teclado
const ABC = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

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

    if (pos.length > 0) {
        // Se escribe la letra en todos los huecos que le tocan
        const huecos = document.getElementById("palabra").getElementsByTagName("span");
        for (let i = 0; i < pos.length; i++) {
            huecos[pos[i]].innerHTML = letra;
        }
        mensaje.innerHTML = "Bien: la " + letra + " esta en la palabra";
    } else {
        fallos++;
        mensaje.innerHTML = "La " + letra + " no esta. Fallos: " + fallos;
    }
}

// Al cargar la pagina se elige la palabra, se pintan los huecos y el teclado
const palabra = elegirPalabra(PALABRAS);
mostrarPalabra(palabra);
document.getElementById("estado").innerHTML =
    "La bomba se desactiva con una palabra de " + palabra.length + " letras";
crearTeclado();