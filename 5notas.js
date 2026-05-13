//crear una clase
class ValidarFormulario {

    constructor(nombre, nota1, nota2, nota3) {
        this.nombre = nombre;
        this.nota1 = nota1;
        this.nota2 = nota2;
        this.nota3 = nota3;
    }

    validarnombre() {

        if (this.nombre.trim() === "") {
            return "El nombre es obligatorio";
        }

        if (this.nombre.length < 4) {
            return "El nombre debe tener mínimo 4 caracteres";
        }

        return "";
    }

    validarnota1() {

        if (this.nota1 === "") {
            return "La nota 1 es obligatoria";
        }

        if (this.nota1 < 0 || this.nota1 > 5) {
            return "La nota 1 debe ser un valor entre 0 y 5";
        }

        return "";
    }

    validarnota2() {

        if (this.nota2 === "") {
            return "La nota 2 es obligatoria";
        }

        if (this.nota2 < 0 || this.nota2 > 5) {
            return "La nota 2 debe ser un valor entre 0 y 5";
        }

        return "";
    }

    validarnota3() {

        if (this.nota3 === "") {
            return "La nota 3 es obligatoria";
        }

        if (this.nota3 < 0 || this.nota3 > 5) {
            return "La nota 3 debe ser un valor entre 0 y 5";
        }

        return "";
    }

    calcularpromedio() {

        let promedio = (
            parseFloat(this.nota1) +
            parseFloat(this.nota2) +
            parseFloat(this.nota3)
        ) / 3;

        return promedio.toFixed(2);
    }

    estado() {

        let promedio = this.calcularpromedio();

        if (promedio >= 3) {
            return "Aprobado";
        } else {
            return "Reprobado";
        }
    }
}


//evento del formulario
document.getElementById("registroformu").addEventListener("submit", function (e) {

    e.preventDefault();

    //captura de datos
    let nombre = document.getElementById("nombre").value;
    let nota1 = document.getElementById("nota1").value;
    let nota2 = document.getElementById("nota2").value;
    let nota3 = document.getElementById("nota3").value;

    //crear objeto
    let formulario = new ValidarFormulario(nombre, nota1, nota2, nota3);

    //validaciones
    let errornombre = formulario.validarnombre();
    let errornota1 = formulario.validarnota1();
    let errornota2 = formulario.validarnota2();
    let errornota3 = formulario.validarnota3();

    //mostrar errores
    document.getElementById("errornombre").innerHTML = errornombre;
    document.getElementById("errornota1").innerHTML = errornota1;
    document.getElementById("errornota2").innerHTML = errornota2;
    document.getElementById("errornota3").innerHTML = errornota3;

    //si no hay errores
    if (errornombre === "" && errornota1 === "" && errornota2 === "" && errornota3 === "") {

        let promedio = formulario.calcularpromedio();
        let estado = formulario.estado();

        document.getElementById("mensaje").innerHTML =
            "El promedio es " + promedio +
            " - Estado: " + estado;

    } else {

        document.getElementById("mensaje").innerHTML = "";
    }
});