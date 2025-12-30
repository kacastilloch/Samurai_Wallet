//requisitos -> resumen financiero, animaciones.
$(document).ready(function () {
    function actualizarInterfaz() {
        let sVisa = localStorage.getItem("saldo_visa") || "150000";
        let sAmer = localStorage.getItem("saldo_american") || "300000";
        let seleccionada = localStorage.getItem("tarjetaSeleccionada") || "visa";

        $("#saldoVisa").text(Number(sVisa).toLocaleString('es-CL'));
        $("#saldoAmerican").text(Number(sAmer).toLocaleString('es-CL'));

        let saldoGrande = (seleccionada === "visa") ? sVisa : sAmer;
        $("#saldoTotal").text("CLP " + Number(saldoGrande).toLocaleString('es-CL'));

        $(".card-visa").removeClass("seleccionada");
        if (seleccionada === "visa") {
            $("#card-visa").addClass("seleccionada").css("order", "1");
            $("#card-american").css("order", "2");
        } else {
            $("#card-american").addClass("seleccionada").css("order", "1");
            $("#card-visa").css("order", "2");
        }
    }

    let h = new Date().getHours();
    let saludo = h < 12 ? "¡Buenos días" : h < 20 ? "¡Buenas tardes" : "¡Buenas noches";
    $("#saludoUsuario").text(saludo + ", Sensei! ⛩️");

    $(".card-visa").on("click", function () {
        let id = $(this).attr("id") === "card-visa" ? "visa" : "american";
        localStorage.setItem("tarjetaSeleccionada", id);
        actualizarInterfaz();
    });

    actualizarInterfaz();
});