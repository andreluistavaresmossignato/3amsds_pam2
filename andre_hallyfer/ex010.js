function contar(array) {
    let total = 0;

    for (let i = 0; i < array.length; i++) {
        total += array[i].length
    }

    return total
}

let palavras = ["Corinthians" , "Palmeiras"]
console.log(contar(palavras))