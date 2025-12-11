// Cambia este valor por el número que desees
const numero = 6;

function factorial(n) {
    if (n < 0) return "No existe factorial de negativos";
    let resultado = 1;
    for (let i = 1; i <= n; i++) {
        resultado *= i;
    }
    return resultado;
}

console.log(`El factorial de ${numero} es: ${factorial(numero)}`);
