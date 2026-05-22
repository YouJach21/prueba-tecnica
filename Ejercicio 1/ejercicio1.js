const fs = require('fs');

function ejercicio1(){
    const entrada = fs.readFileSync('entrada1.txt', 'utf-8');

    const entradaSeparada = entrada.split('\n').map(linea => linea.trim());

    const instruccion1 = entradaSeparada[1];
    const instruccion2 = entradaSeparada[2];
    const msj = entradaSeparada[3];

    resultado1 = revisarMSJ(instruccion1, msj);
    resultado2 = revisarMSJ(instruccion2, msj);

    const salida = `${resultado1}\n${resultado2}`;

    fs.writeFileSync('salida1.txt', salida);
}

function revisarMSJ(instruccion, msj) {
    const n = msj.length - 1;
    let j = 0;
    for (let i = 0; i <= n; i++) {
        if (instruccion[j] === msj[i]) {
            j++; 
            if (j == instruccion.length) {
                return 'SI';
            }
        }
    }
    return 'NO';
}

ejercicio1();