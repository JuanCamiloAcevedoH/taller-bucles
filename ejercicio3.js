

const prompt = require("prompt-sync")();

let opcion;

do {
    console.log("\n=== MENÚ NEQUI ===");
    console.log("1. Ver saldo");
    console.log("2. Enviar dinero");
    console.log("3. Recargar");
    console.log("4. Salir");
    opcion = prompt("Seleccione una opción: ");
    if(opcion === "1"){
        console.log("Mostrando saldo...");
    }
    if(opcion === "2"){
        console.log("Enviando dinero...");
    }
    if(opcion === "3"){
        console.log("Recargando cuenta...");
    }
    if(opcion === "4"){
        console.log("Gracias por usar Nequi");
    }
} 

while(opcion !== "4");

/*
¿En qué se diferencia este do...while del while del ejercicio 2?

El while revisa primero la condición y luego ejecuta.
El do...while ejecuta primero y revisa la condición al final.
*/