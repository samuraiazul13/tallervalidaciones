//crear una clase
class ValidarFormulario {

    constructor(contrasenaActual, nuevaContrasena, confirmarNuevaContrasena) {

        this.contrasenaActual = contrasenaActual;
        this.nuevaContrasena = nuevaContrasena;
        this.confirmarNuevaContrasena = confirmarNuevaContrasena;
    }

    validarContrasenaActual() {

        if (this.contrasenaActual === "") {
            return "La contraseña actual es obligatoria";
        }

        return "";
    }

    validarNuevaContrasena() {

        if (this.nuevaContrasena === "") {
            return "La nueva contraseña es obligatoria";
        }

        if (this.nuevaContrasena.length < 8) {
            return "La nueva contraseña debe tener mínimo 8 caracteres";
        }

        // Validar letras y números
        let expresion = /^(?=.*[A-Za-z])(?=.*\d).+$/;

        if (!expresion.test(this.nuevaContrasena)) {
            return "La contraseña debe ser alfanumérica";
        }

        if (this.nuevaContrasena === this.contrasenaActual) {
            return "La nueva contraseña no puede ser igual a la actual";
        }

        return "";
    }

    validarConfirmarContrasena() {

        if (this.confirmarNuevaContrasena === "") {
            return "Debe confirmar la nueva contraseña";
        }

        if (this.confirmarNuevaContrasena !== this.nuevaContrasena) {
            return "Las contraseñas no coinciden";
        }

        return "";
    }
}


//evento del formulario
document.getElementById("registroformu").addEventListener("submit", function (e) {

    e.preventDefault();

    //captura de datos
    let contrasenaActual = document.getElementById("contrasenaactual").value;

    let nuevaContrasena = document.getElementById("nuevacontrasena").value;

    let confirmarNuevaContrasena = document.getElementById("confirmarnuevacontrasena").value;

    //crear objeto
    let formulario = new ValidarFormulario(contrasenaActual, nuevaContrasena, confirmarNuevaContrasena
    );

    //validaciones
    let errorActual = formulario.validarContrasenaActual();

    let errorNueva = formulario.validarNuevaContrasena();

    let errorConfirmar = formulario.validarConfirmarContrasena();

    //mostrar errores
    document.getElementById("errorcontrasenaactual").innerHTML = errorActual;

    document.getElementById("errornuevacontrasena").innerHTML = errorNueva;

    document.getElementById("errorconfirmarnuevacontrasena").innerHTML = errorConfirmar;

    //si no hay errores
    if (errorActual === "" && errorNueva === "" && errorConfirmar === "") {
        document.getElementById("mensaje").innerHTML = "Contraseña cambiada exitosamente";
    }
    else {
        document.getElementById("mensaje").innerHTML = "";
    }

});