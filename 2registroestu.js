class validarformulario {

     constructor(nombre, correo, edad, programa)
    {
        this.nombre = nombre;
        this.correo = correo;
        this.edad = edad;
        this.programa = programa;
    }

    validarnombre() {

        if(this.nombre === ""){
            return "El nombre es obligatorio";
        }

        if(this.nombre.length < 4){
            return "El nombre debe tener minimo 4 caracteres";
        }

        return "";
    }

    validarcorreo() {

        if(this.correo === ""){
            return "El correo es obligatorio";
        }

        if(!this.correo.includes("@")){
            return "Correo invalido";
        }

        return "";
    }

    validaredad() {

        if(this.edad === ""){
            return "La edad es obligatoria";
        }

        if(this.edad < 14){
            return "La edad debe ser mayor o igual a 14 años";
        }

        return "";
    }

    validarprograma() {

        if(this.programa === ""){
            return "El programa de estudio es obligatorio";
        }

        return "";
    }
}

//evento del formulario
document.getElementById("registroformu").addEventListener("submit", function(e)
{
    e.preventDefault();

    //captura de datos
    let nombre = document.getElementById("nombre").value;
    let correo = document.getElementById("correo").value;
    let edad = document.getElementById("edad").value;
    let programa = document.getElementById("programa").value;


    //crear objeto
    let formulario = new validarformulario(nombre, correo, edad, programa);

    //validaciones
    let errornombre = formulario.validarnombre();
    let errorcorreo = formulario.validarcorreo();
    let erroredad = formulario.validaredad();
    let errorprograma = formulario.validarprograma();

    //mostrar los errores
    document.getElementById("errornombre").innerHTML = errornombre;
    document.getElementById("errorcorreo").innerHTML = errorcorreo;
    document.getElementById("erroredad").innerHTML = erroredad;
    document.getElementById("errorprograma").innerHTML = errorprograma;

    //si no hay errores
    if(errornombre === "" && errorcorreo === "" && erroredad === "" && errorprograma === "")
    {
        document.getElementById("mensaje").innerHTML = "Registro de formulario exitoso";
    }
    else
    {
        document.getElementById("mensaje").innerHTML = "";
    }

});