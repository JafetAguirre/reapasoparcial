document.getElementById('iniciar').addEventListener('click', function() {
    const departamentosValidos = ['HUEHUETENANGO', 'QUETZALTENANGO', 'GUATEMALA', 'SALIR'];
    let contadorHuehuetenango = 0;
    let continuar = true;
    let resultados = [];

    while (continuar) {
        let departamento = prompt("Ingrese el departamento (HUEHUETENANGO, QUETZALTENANGO, GUATEMALA) o SALIR para terminar:").toUpperCase();

        if (!departamentosValidos.includes(departamento)) {
            alert("Error: departamento inválido. Intente nuevamente.");
            continue; // vuelve a pedir departamento
        }

        if (departamento === "SALIR") {
            continuar = false;
            break;
        }

        let edadStr = prompt("Ingrese la edad:");
        let edad = parseInt(edadStr);

        if (isNaN(edad) || edad < 0) {
            alert("Error: edad inválida. Intente nuevamente.");
            continue; // vuelve a pedir todo
        }

        let puedeVotar = edad >= 18 ? "Puede votar." : "No puede votar.";

        if (departamento === "HUEHUETENANGO") {
            contadorHuehuetenango++;
        }

        let mensaje = `Departamento: ${departamento}, Edad: ${edad}. ${puedeVotar}`;
        alert(mensaje);
        resultados.push(mensaje);
    }

    // Mostrar conteo final en la página
    const divResultados = document.getElementById('resultados');
    divResultados.innerHTML = `<p>Proceso finalizado.</p><p>Cantidad de ciudadanos de Huehuetenango: ${contadorHuehuetenango}</p>`;

    // Opcional: mostrar todos los mensajes ingresados
    let lista = "<ul>";
    for (let msg of resultados) {
        lista += `<li>${msg}</li>`;
    }
    lista += "</ul>";
    divResultados.innerHTML += lista;
});
