//crear un clase 
class validarformulario {

    constructor(nombre, correo, contraseña)
    {
        this.nombre = nombre;
        this.correo = correo;
        this.contraseña = contraseña;
    }

    validarnombre() {

        if(this.nombre === ""){
            return "El usuario es obligatorio";
        }

        return "";
    }

    validarcontraseña() {

        if(this.contraseña === "")
        {
            return "Contraseña es obligatoria";
        }

        if(this.contraseña.length < 8)
        {
            return "La contraseña debe tener minimo 8 caracteres";
        }

        return "";
    }
}

//evento del formulario
document.getElementById("registroformu").addEventListener("submit", function(e) {
    e.preventDefault();

    //captura de datos
    let usuario = document.getElementById("usuario").value;
    let contraseña = document.getElementById("password").value;

    //crear objeto
    let formulario = new validarformulario(usuario, contraseña);

    //validaciones
    let errorusuario = formulario.validarnombre();
    let errorpasword = formulario.validarcontraseña();

    //mostrar los errores
    document.getElementById("errorusuario").innerHTML = errorusuario;
    document.getElementById("errorpasword").innerHTML = errorpasword;

    //si no hay errores
    if(errorusuario === "" && errorpasword === "")
    {
        document.getElementById("mensaje").innerHTML = "Registro de formulario exitoso";
    }
    else
    {
        document.getElementById("mensaje").innerHTML = "";
    }

}); 