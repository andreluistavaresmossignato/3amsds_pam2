function inverterNumero(num) {
  return parseInt(num.toString().split('').reverse().join(''), 10)
}
let numero = 12345
console.log(inverterNumero(numero))