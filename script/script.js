function calcularIMC() {
    let pesoUsuario = parseFloat(document.getElementById('peso').value);
    let alturaUsuario = parseFloat(document.getElementById('altura').value);

    let resultado = parseFloat((pesoUsuario / (alturaUsuario ** 2)).toFixed(2));

    return resultado
}

function faixaImc(imc) {
    if (imc < 18.5) {
        return "Abaixo do peso";
    }
    else if (18.5 <= imc  &&  imc <= 24.9) {
        return "Peso normal";
    }
    else if (25 <= imc && imc <= 29.9) {
        return "Sobrepeso";
    }
    else {
        return "Obesidade";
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
    }
}

document.getElementById('calcular').onclick = function() {
    let imc = calcularIMC();
    let faixa = faixaImc(imc);
    let cor = corDaFaixa(faixa);

    document.getElementById('imcresultado').innerText = "Seu IMC é: " + imc;

    document.getElementById("faixadoimc").innerText = faixa;
    
    document.getElementById("faixadoimc").style.color = cor;
}