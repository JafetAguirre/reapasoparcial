function calcularIMC() {
    let peso = parseFloat(document.getElementById("peso").value);
    let altura = parseFloat(document.getElementById("altura").value);
    let resultadoDiv = document.getElementById("resultado");

    if (isNaN(peso) || isNaN(altura) || peso <= 0 || altura <= 0) {
        resultadoDiv.innerHTML = "⚠️ Por favor, ingrese valores válidos.";
        return;
    }

    let imc = peso / (altura * altura);
    let diagnostico = "";

    if (imc < 16) {
        diagnostico = "Criterio de ingreso en hospital";
    } else if (imc >= 16 && imc < 17) {
        diagnostico = "Infrapeso";
    } else if (imc >= 17 && imc < 18) {
        diagnostico = "Bajo peso";
    } else if (imc >= 18 && imc < 25) {
        diagnostico = "Peso normal (saludable)";
    } else if (imc >= 25 && imc < 30) {
        diagnostico = "Sobrepeso (obesidad de grado I)";
    } else if (imc >= 30 && imc < 35) {
        diagnostico = "Sobrepeso crónico (obesidad de grado II)";
    } else if (imc >= 35 && imc < 40) {
        diagnostico = "Obesidad premórbida (obesidad de grado III)";
    } else {
        diagnostico = "Obesidad mórbida (obesidad de grado IV)";
    }

    resultadoDiv.innerHTML = `💡 Tu IMC es <strong>${imc.toFixed(2)}</strong><br>📋 Diagnóstico: <strong>${diagnostico}</strong>`;
}
