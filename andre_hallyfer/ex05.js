function fibo(numero) {
    if (numero >= 3) {
        let resultado = (numero - 1) + (numero - 2)
        console.log(`O resultado é: ${resultado}`)
    } else {
        console.log(`Número inválido, escreva um número maior que 3`)
    }
}

fibo(34)