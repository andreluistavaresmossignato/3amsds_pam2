let palavras = ["Corinthians", "Palmeiras", "Atletico"]

function inicial(palavras) {
    resultado = []
    qtdResultado = 0
    for(i = 0; i < palavras.length; i++) {
        switch (palavras[i].charAt(0).toLowerCase()){
            case 'a':
                resultado[qtdResultado] = palavras[i]
                qtdResultado++
        }
    }

    return resultado
}

resultado = inicial(palavras)
console.log(resultado)