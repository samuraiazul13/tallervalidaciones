if (
    errornombre === "" &&
    errornumeropersonas === "" &&
    errorfecha === "" &&
    errorhora === ""
) {
    document.getElementById("mensaje").innerHTML =
        " Reserva registrada exitosamente";

    console.log("Reserva OK");
} else {
    document.getElementById("mensaje").innerHTML = "";
    console.log("Errores en formulario");
}