

const movimientos = [
    { tipo: "ingreso", valor: 50000 },
    { tipo: "retiro", valor: -10000 },
    { tipo: "ingreso", valor: 0 },
    { tipo: "comercio", valor: -25000 },
    { tipo: "comercio", valor: -5000 }
];

for(let i = 0; i < movimientos.length; i++){
    if(movimientos[i].valor === 0){
        continue;
    }
    if(movimientos[i].tipo === "comercio"){
        console.log("Primer comercio encontrado en la posición:", i);
        break;
    }
}

/*
¿Después del break se revisan los movimientos que vienen después?
R/. No.
El bucle termina inmediatamente.

Si quitaras el break, ¿encontrarías el primero o el último?
Encontrarías todos los comercios.
Y si guardaras la posición en una variable: posicionEncontrada = i;
esa variable se iría actualizando cada vez.
Al final terminaría guardando la posición del último comercio, porque fue el último que encontró.
*/