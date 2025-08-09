function mostrarMes() {
    let mesNum = parseInt(prompt("Ingrese el mes en número (1-12):"));
    let anio = parseInt(prompt("Ingrese el año (ej. 2024):"));

    const meses = [
        "enero", "febrero", "marzo", "abril", "mayo", "junio",
        "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"
    ];

    // Validar mes
    if (isNaN(mesNum) || mesNum < 1 || mesNum > 12 || isNaN(anio) || anio <= 0) {
        document.getElementById("resultado").innerHTML = "<span class='error'>⚠️ Datos inválidos, intente nuevamente.</span>";
        return;
    }

    let dias;
    switch (mesNum) {
        case 2: // Febrero
            dias = (anio % 4 === 0 && (anio % 100 !== 0 || anio % 400 === 0)) ? 29 : 28;
            break;
        case 4: case 6: case 9: case 11:
            dias = 30;
            break;
        default:
            dias = 31;
    }

    let mesPalabra = meses[mesNum - 1];
    document.getElementById("resultado").innerHTML =
        `📅 <strong>${mesPalabra}</strong> del año <strong>${anio}</strong> tiene <strong>${dias}</strong> días.`;
}
