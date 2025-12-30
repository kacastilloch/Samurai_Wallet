//requisito -> validación de iniciar sesion (credencial email y contraseña)
//email = karina@gmail.com
//contraseña = 1234
$(document).ready(function () {
    const emailValido = "karina@gmail.com";
    const contrasenaValido = "1234";

    $('#iniciarSesion').on('submit', function (evento) {
        evento.preventDefault();

        let emailIngresado = $('#emailI').val();
        let contrasenaIngresado = $('#passwordI').val();

        if (emailIngresado === emailValido && contrasenaIngresado === contrasenaValido) {
            $('#mensajeIniciar').fadeIn();

            setTimeout(() => {
                window.location.href = "../pages/menu.html";
            }, 2000);
        } else {
            alert("❌ Email o contraseña incorrectos, inténtalo nuevamente ❌");
        }
    });
});