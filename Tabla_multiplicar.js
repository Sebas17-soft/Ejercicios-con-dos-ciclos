const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Ingresa un número: ', (numero) => {
    numero = parseInt(numero);

    console.log(`\nTabla de multiplicar del ${numero} usando FOR ===`);
    for (let i = 1; i <= 10; i++) {
        console.log(`${numero} x ${i} = ${numero * i}`);
    }

    console.log(`\nTabla de multiplicar del ${numero} usando WHILE ===`);
    let j = 1;
    while (j <= 10) {
        console.log(`${numero} x ${j} = ${numero * j}`);
        j++;
    }

    rl.close();
});