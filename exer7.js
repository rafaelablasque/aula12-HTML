let num1 = parseInt(prompt("digite um número"));
let num2 = parseInt(prompt("digite um número"));

let opcao = parseInt(prompt(`escolha uma operação matematica: \n 1-Adição\n 2-Subtração\n 3-Multiplicação\n 4-Divisão`));

function operacoes(num1, num2){
    switch (opcao) {
    case 1:
        return num1+num2;
        break;
    case 2:
        return num1-num2;
        break;
    case 3:
        return num1*num2;
        break;
    case 4:
        return num1/num2;
        break;
    default: 
    alert(`Invalido`)
        break;
    }
}

alert(`resultado: ${operacoes(num1, num2)}`);