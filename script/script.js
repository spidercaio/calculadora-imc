function calcularIMC() {
    let pesoUsuario = parseFloat(document.getElementById('peso').value);
    let alturaUsuario = parseFloat(document.getElementById('altura').value);

    let validacaoEntrada = validarEntradaUsuario(pesoUsuario, alturaUsuario);

    if(validacaoEntrada === "OK" ){
        let resultado = parseFloat((pesoUsuario / (alturaUsuario ** 2)).toFixed(2));
        return resultado;
    }
    else {
        return validacaoEntrada;
    }

}

function validarEntradaUsuario(peso, altura){
    if ((peso <= 0) || (altura <= 0) || isNaN(peso) || isNaN(altura)){
        return "Os valores não podem ser nulos ou negativos";
    }
    else if((peso < altura) || (altura >= 2.80) || (peso >= 1000)) { //altura e peso máximo que o ser humano pode chegar
        return "Altura ou peso inválido";
    }
    else {
        return "OK";
    }
}

function faixaImc(imc) {
    if (imc < 18.5) {
        return "Abaixo do peso";
    }
    else if (18.5 <= imc && imc < 25) {
        return "Peso normal";
    }
    else if (25 <= imc && imc < 30) {
        return "Sobrepeso";
    }
    else if (imc >= 30) {
        return "Obesidade";
    }
    else {
        return "Não determinado"
    }

}

function corDaFaixa(faixaDoImc) {
    switch (faixaDoImc) {
        case "Abaixo do peso":
            return "blue";
        case "Peso normal":
            return "green";
        case "Sobrepeso":
            return "orange";
        case "Obesidade":
            return "red";
        default:
            return "white";
    }
}

document.getElementById('calcular').onclick = function() {
    let imc = calcularIMC();
    let faixa = faixaImc(imc);
    let cor = corDaFaixa(faixa);

    if (typeof imc === "string"){
        document.getElementById('imcresultado').innerText = imc;
    }
    else {
        document.getElementById('imcresultado').innerText = `Seu IMC é: ${imc}`;
    }

    document.getElementById("faixadoimc").innerText = faixa;
    
    document.getElementById("faixadoimc").style.color = cor;
}