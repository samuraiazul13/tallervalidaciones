// crear clase
class ValidarFormulario {

    constructor(nombrepaciente, edad, peso, estatura) {
        this.nombrepaciente = nombrepaciente;
        this.edad = edad;
        this.peso = peso;
        this.estatura = estatura;
    }

    validarnombrepaciente() {

        if (this.nombrepaciente === "") {
            return "El nombre del paciente es obligatorio";
        }

        if (this.nombrepaciente.length < 4) {
            return "El nombre del paciente debe tener mínimo 4 caracteres";
        }

        return "";
    }

    validaredad() {

        if (this.edad === "") {
            return "La edad es obligatoria";
        }

        if (isNaN(this.edad) || this.edad <= 0) {
            return "Edad inválida";
        }

        return "";
    }

    validarpeso() {

        if (this.peso === "") {
            return "El peso es obligatorio";
        }

        if (isNaN(this.peso) || this.peso <= 0) {
            return "Peso inválido";
        }

        return "";
    }

    validarestatura() {

        if (this.estatura === "") {
            return "La estatura es obligatoria";
        }

        if (isNaN(this.estatura) || this.estatura <= 0) {
            return "Estatura inválida";
        }

        return "";
    }
}

// calcular IMC
function calcularIMC(peso, estatura) {
    return peso / (estatura / 100) ** 2;
}

// clasificar peso (✔️ CORREGIDO)
function clasificarPeso(imc) {

    if (imc < 18.5) {
        return "Bajo peso";
    }
    else if (imc < 25) {
        return "Peso normal";
    }
    else if (imc < 30) {
        return "Sobrepeso";
    }
    else {
        return "Obesidad";
    }
}

// evento del formulario
document.getElementById("registroformu").addEventListener("submit", function (e) {

    e.preventDefault();

    // capturar datos
    let nombrepaciente = document.getElementById("nombrepaciente").value;
    let edad = document.getElementById("edad").value;
    let peso = parseFloat(document.getElementById("peso").value);
    let estatura = parseFloat(document.getElementById("estatura").value);

    // crear objeto
    let formulario = new ValidarFormulario(nombrepaciente, edad, peso, estatura);

    // validaciones
    let errornombrepaciente = formulario.validarnombrepaciente();
    let erroredad = formulario.validaredad();
    let errorpeso = formulario.validarpeso();
    let errorestatura = formulario.validarestatura();

    // mostrar errores
    document.getElementById("errornombrepaciente").innerHTML = errornombrepaciente;
    document.getElementById("erroredad").innerHTML = erroredad;
    document.getElementById("errorpeso").innerHTML = errorpeso;
    document.getElementById("errorestatura").innerHTML = errorestatura;

    // si no hay errores
    if ( errornombrepaciente === "" && erroredad === "" && errorpeso === "" && errorestatura === "") {

        let imc = calcularIMC(peso, estatura);
        let clasificacion = clasificarPeso(imc);

        document.getElementById("mensaje").innerHTML = "Paciente registrado exitosamente<br>" + "IMC: " + imc.toFixed(2) + "<br>" + "Clasificación: " + clasificacion;

    } else {
        document.getElementById("mensaje").innerHTML = "";
    }
});