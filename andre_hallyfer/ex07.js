let numero = 5

function primo(n) {
    for(i = 2; i <= Math.sqrt(n); i++) {
        if(n % i === 0) return "não é"
    }

    return "é"
}

resultado = primo(numero)
console.log(`O número ${numero} ${resultado} primo`)