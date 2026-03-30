let numero1 = 2
let numero2 = 1

function maior (n1, n2) {
    if(n1 > n2) {
        resultado = "Maior"
    } else if (n1 < n2) {
        resultado = "Menor"
    } else {
        resultado = "Igual"
    }
    return resultado
}

resultado = maior(numero1, numero2)
console.log(`O número ${numero1} é ${resultado} que o número ${numero2}`)