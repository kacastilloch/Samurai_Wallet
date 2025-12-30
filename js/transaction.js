$(document).ready(function () {
    let historialGuardado = localStorage.getItem("historial_html");

    if (historialGuardado && historialGuardado.trim() !== "") {
        $("#tablaHistorial").html(historialGuardado);
        $("#mensajeVacio").hide();
    } else {
        $("#mensajeVacio").show();
    }

    $("#btnLimpiar").on("click", function() {
        localStorage.removeItem("historial_html");
        $("#tablaHistorial").empty();
        $("#mensajeVacio").fadeIn();
        alert("Historial borrado correctamente.");
    });
});