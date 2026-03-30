let numeros = [1, 2, 3]

function produto(n) {
    total = 1
    for(i = 0; i < n.length; i++) {
        total *= n[i]
    }
    return total
}

resultado = produto(numeros)
console.log(`O produto entre os número é: ${resultado}`)