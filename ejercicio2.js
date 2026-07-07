

const prompt = require("prompt-sync")();

const pinCorrecto = "1234";

let intento = prompt("Escribe tu PIN: ");

while (intento !== pinCorrecto) {
    console.log("PIN incorrecto");
    intento = prompt("Intenta nuevamente: ");
}

console.log("Bienvenido a Nequi");


/*
¿Qué pasa si olvidas volver a pedir el intento dentro del bucle?
 R/. Se crea un bucle infinito, porque el valor de intento nunca cambia y la condición nunca llega a ser falsa.

¿Cómo lo evitas?
 R/. Haciendo que dentro del while cambie alguna variable relacionada con la condición: intento = prompt("Intenta nuevamente: ");
 o modificando un contador en otros tipos de ejercicios.

 Regla de oro: todo while debe tener algo dentro que pueda hacer que la condición eventualmente se vuelva falsa.
 Ese es el secreto para evitar bucles infinitos. 
 */