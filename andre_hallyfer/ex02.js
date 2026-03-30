let numero = 4

function par_ou_impar (n) {
    if(numero % 2 == 0) {
        resultado = true
    } else {
        resultado = false
    }
    return resultado
}

resultado = par_ou_impar(numero)
console.log(`O número ${numero} é Par?`)
console.log(resultado)