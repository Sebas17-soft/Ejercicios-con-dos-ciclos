const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let opcion = 0;

function menuWhile() {
    if (opcion === 4) {
        console.log("¡Hasta luego!");
        rl.close();
        return;
    }

    console.log("\n===== MENÚ =====");
    console.log("1. Opción 1");
    console.log("2. Opción 2");
    console.log("3. Opción 3");
    console.log("4. Salir");

    rl.question("Selecciona una opción (1-4): ", function(input) {
        opcion = parseInt(input);

        if (opcion >= 1 && opcion <= 3) {
            console.log("Seleccionaste la opción " + opcion);
        } else if (opcion !== 4) {
            console.log("Opción inválida");
        }

        menuWhile(); // vuelve a ejecutarse (como while)
    });
}

menuWhile();