$(document).ready(function () {
    $("#formCargarSaldo").on("submit", function (e) {
        e.preventDefault();

        let cuenta = $("#cuentaADepositar").val();
        let montoIngresado = $("#montoDeposito").val();
        let montoAAgregar = Number(montoIngresado);

        let claveSaldo = "";
        let saldoInicialPorDefecto = 0;

        if (cuenta === "visa") {
            claveSaldo = "saldo_visa";
            saldoInicialPorDefecto = 150000;
        } else {
            claveSaldo = "saldo_american";
            saldoInicialPorDefecto = 300000;
        }

        let saldoActual = localStorage.getItem(claveSaldo);

        if (saldoActual === null) {
            saldoActual = saldoInicialPorDefecto;
        } else {
            saldoActual = Number(saldoActual);
        }

        let nuevoSaldo = saldoActual + montoAAgregar;
        localStorage.setItem(claveSaldo, nuevoSaldo.toString());

        let fecha = new Date().toLocaleDateString();
        let filaHTML = `
            <tr>
                <td>${fecha}</td>
                <td>Depósito en ${cuenta.toUpperCase()}</td>
                <td class="monto-positivo">+ $${montoAAgregar}</td>
            </tr>
        `;

        let historialPrevio = localStorage.getItem("historial_html") || "";

        localStorage.setItem("historial_html", filaHTML + historialPrevio);

        $("#mensajeExito").fadeIn();
        $(this)[0].reset();

        setTimeout(function () {
            window.location.href = "menu.html";
        }, 2000);
    });
});