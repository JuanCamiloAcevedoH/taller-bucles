


const usuarios = [
    {nombre: "Juan",movimientos: [100, -50, 200]},
    {nombre: "Ana",movimientos: [300, -100, -50]},
    {nombre: "Luis",movimientos: [500, -200]}
];

for(let i = 0; i < usuarios.length; i++) {
    let totalUsuario = 0;
    for(let j = 0; j < usuarios[i].movimientos.length; j++) {
        totalUsuario += usuarios[i].movimientos[j];
    }
    
    console.log("Usuario:",usuarios[i].nombre,"- Total:",totalUsuario);
}