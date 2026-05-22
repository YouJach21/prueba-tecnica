const fs = require('fs');

function ejercicio2() {
    const entrada = fs.readFileSync('entrada2.txt', 'utf-8');

    const arrEntrada = entrada.split('\n').map(linea => linea.trim());

    const [ganador, puntaje] = calcularGanador(arrEntrada);

    const salida = `${ganador} ${puntaje}`;

    fs.writeFileSync('salida2.txt', salida);
}

function calcularGanador(arr) {
    const n = arr[0];
    let acc1 = 0;
    let acc2 = 0;
    let ganador;
    let ventaja = 0;
    for (let i = 1; i <= n; i++) {

        let puntajes = arr[i].split(' ');

        acc1 += Number(puntajes[0]);
        acc2 += Number(puntajes[1]);

        let diff = acc1 - acc2;

        if (Math.abs(diff) > ventaja) {
            ganador = diff > 0 ? 1 : diff < 0 ? 2 : ganador;
            ventaja = Math.abs(diff);
        }
    }
    return [ganador, ventaja];
}

ejercicio2();