// Suma de números impares entre 1 y 20 usando dos tipos de ciclos

// Método 1: Usando for
function sumaImparesFor() {
    let suma = 0;
    for (let i = 1; i <= 20; i += 2) {
        console.log("Número impar:", i);
        suma += i;
    }
    return suma;
}

// Método 2: Usando while
function sumaImparesWhile() {
    let suma = 0;
    let i = 1;
    while (i <= 20) {
        console.log("Número impar:", i);
        suma += i;
        i += 2;
    }
    return suma;
}

console.log("Suma con for:", sumaImparesFor());
console.log("Suma con while:", sumaImparesWhile());