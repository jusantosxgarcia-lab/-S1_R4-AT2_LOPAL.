let Num = Number(prompt("digite um número"))
let resultado = Num % 2

if (isNaN(Num)) { alert("voce não digitou um número") }
else
    if (resultado == 0) { alert("seu número é par") }
else {
    alert("esse número é ímpar")
}
