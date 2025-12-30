//requisitos -> agregar evento nuevo contacto y buscar contacto
$(document).ready(function () {
    function cargarMisSaldos() {
        let visa = localStorage.getItem("saldo_visa") || "150000";
        let amex = localStorage.getItem("saldo_american") || "300000";

        $("#visor-saldo-visa").text(Number(visa).toLocaleString('es-CL'));
        $("#visor-saldo-amex").text(Number(amex).toLocaleString('es-CL'));
    }
    cargarMisSaldos();

    let contactosExtra = localStorage.getItem("contactos_html_extra") || "";
    if (contactosExtra !== "") {
        $("#listaContactos").append(contactosExtra);
    }

    function cargarSaldosAmigos() {
        $(".contacto-item").each(function () {
            let id = $(this).data("id");
            let saldo = localStorage.getItem("saldo_amigo_" + id) || "0";
            $(this).find(".saldo-amigo span").text(saldo);
        });
    }
    cargarSaldosAmigos();

    $("#buscadorContacto").on("keyup", function () {
        var valor = $(this).val().toLowerCase();
        $("#listaContactos .contacto-item").filter(function () {
            $(this).toggle($(this).text().toLowerCase().indexOf(valor) > -1)
        });
    });

    $("#btnGuardar").on("click", function () {
        let nombre = $("#nombreNuevo").val();
        let rut = $("#rutNuevo").val();
        let banco = $("#bancoNuevo").val();
        let idUnico = nombre.split(" ")[0].toLowerCase() + Math.floor(Math.random() * 100);

        if (nombre && rut && banco) {
            let nuevoHTML = `
                <div class="list-group-item bg-dark text-custom-nombres border-secondary contacto-item p-3" data-id="${idUnico}">
                    <div class="d-flex justify-content-between align-items-center">
                        <div>
                            <h5 class="mb-0 nom-c">${nombre}</h5>
                            <small class="text-custom-extras ban-c">${banco}</small>
                        </div>
                        <div class="text-end">
                            <small class="d-block text-secondary mb-1 rut-c">${rut}</small>
                            <span class="saldo-amigo">Su saldo: $<span id="saldo-amigo-${idUnico}">0</span></span>
                        </div>
                    </div>
                </div>`;

            $("#listaContactos").append(nuevoHTML);

            let htmlGuardado = localStorage.getItem("contactos_html_extra") || "";
            localStorage.setItem("contactos_html_extra", htmlGuardado + nuevoHTML);

            $('#modalNuevoContacto').modal('hide');
            $("#formNuevoContacto")[0].reset();
        } else {
            alert("Completa todos los datos.");
        }
    });

    $(document).on("click", ".contacto-item", function () {
        $(".contacto-item").removeClass("activo");
        $(this).addClass("activo");

        let nombre = $(this).find(".nom-c").text();
        let idDestino = $(this).data("id");

        $("#nombreSeleccionado").text(nombre);
        $("#btnEnviarDinero").data("id-destino", idDestino);

        $("#seccionEnviar").fadeIn();
        $("html, body").animate({ scrollTop: $("#seccionEnviar").offset().top }, 500);
    });

    $("#btnEnviarDinero").on("click", function () {
        let monto = Number($("#montoTransferir").val());
        let idDestinatario = $(this).data("id-destino");
        let nombreDestinatario = $("#nombreSeleccionado").text();

        let tarjetaActiva = localStorage.getItem("tarjetaSeleccionada") || "visa";
        let claveTuSaldo = (tarjetaActiva === "visa") ? "saldo_visa" : "saldo_american";
        let tuSaldoActual = Number(localStorage.getItem(claveTuSaldo) || (tarjetaActiva === "visa" ? 150000 : 300000));

        let claveSaldoAmigo = "saldo_amigo_" + idDestinatario;
        let saldoAmigoActual = Number(localStorage.getItem(claveSaldoAmigo) || 0);

        if (monto > 0 && monto <= tuSaldoActual) {
            let tuNuevoSaldo = tuSaldoActual - monto;
            let amigoNuevoSaldo = saldoAmigoActual + monto;

            localStorage.setItem(claveTuSaldo, tuNuevoSaldo);
            localStorage.setItem(claveSaldoAmigo, amigoNuevoSaldo);

            cargarMisSaldos();
            //calculo matematico que menciono el profe
            $("#math-tu-saldo").text(`$${tuSaldoActual} - $${monto} = $${tuNuevoSaldo}`);
            $("#math-dest-saldo").text(`$${saldoAmigoActual} + $${monto} = $${amigoNuevoSaldo}`);
            $("#calculoMatematico").fadeIn();

            let fecha = new Date().toLocaleDateString();
            let filaHTML = `
                <tr>
                    <td>${fecha}</td>
                    <td>Envío a ${nombreDestinatario}</td>
                    <td class="monto-negativo">- $${monto}</td>
                </tr>`;
            let historialPrevio = localStorage.getItem("historial_html") || "";
            localStorage.setItem("historial_html", filaHTML + historialPrevio);

            setTimeout(function () {
                alert("Transferencia realizada con éxito.");
                location.reload();
            }, 2500);

        } else if (monto > tuSaldoActual) {
            alert("Saldo insuficiente en tu tarjeta " + tarjetaActiva.toUpperCase());
        } else {
            alert("Monto inválido.");
        }
    });

});