class validarformulario {

     constructor(nombre, cargo, salario, horasextras)
    {
        this.nombre = nombre;
        this.cargo = cargo;
        this.salario = salario;
        this.horasextras = horasextras;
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

    validarcargo() {

        if(this.cargo === ""){
            return "El cargo es obligatorio";
        }

        return "";
    }

    validarsalario() {

        if(this.salario === ""){
            return "El salario es obligatorio";
        }

        if(this.salario <= 0){
            return "El salario debe ser un valor positivo";
        }

        return "";
    }

    validarhorasextras() {

        if(this.horasextras === ""){
            return "Las horas extras son obligatorias";
        }

        if(this.horasextras < 0){
            return "Las horas extras deben ser un valor no negativo";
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
    let cargo = document.getElementById("cargo").value;
    let salario = document.getElementById("salario").value;
    let horasextras = document.getElementById("horasextras").value;


    //crear objeto
    let formulario = new validarformulario(nombre, cargo, salario, horasextras);

    //validaciones
    let errornombre = formulario.validarnombre();
    let errorcargo = formulario.validarcargo();
    let errorsalario = formulario.validarsalario();
    let errorhorasextras = formulario.validarhorasextras();

    //mostrar los errores
    document.getElementById("errornombre").innerHTML = errornombre;
    document.getElementById("errorcargo").innerHTML = errorcargo;
    document.getElementById("errorsalario").innerHTML = errorsalario;
    document.getElementById("errorhorasextras").innerHTML = errorhorasextras;

    //si no hay errores
    if(errornombre === "" && errorcargo === "" && errorsalario === "" && errorhorasextras === "")
    {
        document.getElementById("mensaje").innerHTML = "Registro de formulario exitoso";
    }
    else
    {
        document.getElementById("mensaje").innerHTML = "";
    }

});