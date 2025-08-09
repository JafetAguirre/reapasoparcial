function registrarNotas() {
    let contador0a40 = 0, suma0a40 = 0;
    let contador41a70 = 0, suma41a70 = 0;
    let contador71a100 = 0, suma71a100 = 0;

    for (let i = 1; i <= 15; i++) {
        let curso = prompt(`Ingrese el nombre del curso #${i}:`);
        let nota = parseFloat(prompt(`Ingrese la nota del curso "${curso}":`));

        if (nota >= 0 && nota <= 40) {
            contador0a40++;
            suma0a40 += nota;
        } else if (nota >= 41 && nota <= 70) {
            contador41a70++;
            suma41a70 += nota;
        } else if (nota >= 71 && nota <= 100) {
            contador71a100++;
            suma71a100 += nota;
        } else {
            alert("⚠️ Nota fuera de rango (0-100), no será contabilizada.");
            i--; // Para que vuelva a pedir este curso
        }
    }

    let totalNotas = contador0a40 + contador41a70 + contador71a100;
    let sumaTotal = suma0a40 + suma41a70 + suma71a100;
    let promedio71a100 = contador71a100 > 0 ? (suma71a100 / contador71a100).toFixed(2) : 0;
    let promedioTotal = totalNotas > 0 ? (sumaTotal / totalNotas).toFixed(2) : 0;

    document.getElementById("resultado").innerHTML = `
        <h3>📊 Resultados</h3>
        <p>Notas entre 0 y 40 puntos: <b>${contador0a40}</b> | Suma: <b>${suma0a40}</b></p>
        <p>Notas entre 41 y 70 puntos: <b>${contador41a70}</b> | Suma: <b>${suma41a70}</b></p>
        <p>Notas entre 71 y 100 puntos: <b>${contador71a100}</b> | Suma: <b>${suma71a100}</b></p>
        <p>Total de notas ingresadas: <b>${totalNotas}</b></p>
        <p>Suma total de notas: <b>${sumaTotal}</b></p>
        <p>Promedio notas (71-100): <b>${promedio71a100}</b></p>
        <p>Promedio total: <b>${promedioTotal}</b></p>
    `;
}
