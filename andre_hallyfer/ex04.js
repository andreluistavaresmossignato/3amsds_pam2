let palavra = "Corinthians"

function vogais(palavra) {
    let qtdvogais = 0
    for(i = 0; i < palavra.length; i++) {
        switch (palavra[i]){
            case 'a': case 'e' : case 'i' : case 'o' : case 'u':
                qtdvogais++
        }
    }
    return qtdvogais
}

resultado = vogais(palavra)
console.log(`A palavra ${palavra} possui ${resultado} vogais`)