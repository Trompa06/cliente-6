"use strict";

// Lista de palabras en mayusculas y sin tildes
const PALABRAS = ["JAVASCRIPT", "NODO", "ARRAY", "FUNCION", "BUCLE",
                  "VARIABLE", "EVENTO", "OBJETO", "CONSOLA", "ELEMENTO"];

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

// Al cargar la pagina se elige la palabra y se pintan los huecos
const palabra = elegirPalabra(PALABRAS);
mostrarPalabra(palabra);
document.getElementById("estado").innerHTML =
    "La bomba se desactiva con una palabra de " + palabra.length + " letras";