let numeros = [1, 2, 3]

function somar (numeros) {
    let soma = 0
    for(i = 0; i < numeros.length; i++) {
        soma += numeros[i]
    }
    return soma
}

resultado = somar(numeros)
console.log(`A soma de todos os números do array é: ${resultado}`)