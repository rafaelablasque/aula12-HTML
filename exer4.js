let num1 = parseInt(prompt("Digite um número:"));
let num2 = parseInt(prompt("Digite um número:"));
let num3 = parseInt(prompt("Digite um número:"));

function calcularMedia(num1, num2, num3){
    return (num1 + num2 + num3)/3;
}

alert(`os numeros ${num1}, ${num2} e ${num3} apresentam a média ${calcularMedia(num1, num2, num3).toExponential(2)}`);