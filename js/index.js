//requisitos de evaluacion->usar jquery
$(document).ready(function() {
    const $textoAnimado = $("#textoCambiante");
    let estado = 0;
    //cambiar texto animado cada 3s
    setInterval(() => {
        $textoAnimado.addClass("hide");
        setTimeout(() => {
            if (estado === 0) {
                $textoAnimado.text("Corte Preciso: Realiza transferencias rápidas y sin errores.");
                estado = 1;
            } else if (estado === 1) {
                $textoAnimado.text("Armadura Digital: Tu saldo y datos están protegidos bajo los estándares más altos.");
                estado = 2;
            } else if (estado === 2) {
                $textoAnimado.text("Camino del Guerrero: Revisa tu historial de transacciones con total claridad.");
                estado = 3;
            } else {
                $textoAnimado.text("Alianzas Estratégicas: Agenda a tus contactos para enviar dinero en un solo clic.");
                estado = 0;
            }

            $textoAnimado.removeClass("hide");
        }, 600);

    }, 3000);
});