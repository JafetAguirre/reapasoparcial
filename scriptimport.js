function calcularImporte() {
    let cliente = prompt("Ingrese el nombre del cliente:");
    let clave = prompt("Ingrese la clave del tipo de gasolina (A, B o C):").toUpperCase();
    let litros = parseFloat(prompt("Ingrese la cantidad de litros consumidos:"));

    const precios = { A: 7.00, B: 7.50, C: 5.00 };
    const tipos = { A: "Magna", B: "Premium", C: "Disel" };

    if (!cliente || !precios[clave] || isNaN(litros) || litros <= 0) {
        document.getElementById("resultado").innerHTML = "<span class='error'>⚠️ Datos inválidos, intente nuevamente.</span>";
        return;
    }

    let precio = precios[clave];
    let tipo = tipos[clave];
    let importe = litros * precio;

    document.getElementById("resultado").innerHTML = `
        <p><strong>Cliente:</strong> ${cliente}</p>
        <p><strong>Tipo de gasolina:</strong> ${tipo} (Clave ${clave})</p>
        <p><strong>Litros consumidos:</strong> ${litros}</p>
        <p><strong>Precio por litro:</strong> $${precio.toFixed(2)}</p>
        <p class="total"><strong>Total a pagar:</strong> $${importe.toFixed(2)}</p>
    `;
}
