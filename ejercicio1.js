

const movimientos = [100000, -50000, 20000, -10000, 5000, -3000];

let total = 0;
let cantidadRetiros = 0;

for (let i = 0; i < movimientos.length; i++) {
    total = total + movimientos[i];                       // total += movimientos[i];
    if (movimientos[i] < 0) {
        cantidadRetiros = cantidadRetiros + 1;            // cantidadRetiros ++;
    }
}

console.log("Total:", total);                               // Acumulador → total

console.log("Cantidad de retiros:", cantidadRetiros);       // Contador → cantidadRetiros

//console.log() dentro del bucle → muestra el proceso.
//console.log() fuera del bucle → muestra el resultado final.



