let num1 = parseInt(prompt(`Digite um numero:`));
let num2 = parseInt(prompt(`Digite um numero:`));

function numeroMaior(num1, num2){
    if(num1 > num2){
        return num1
    }
    else{
        return num2
    }
}
alert(`O numero maior é ${numeroMaior(num1, num2)}`);