//crear un clase 
class validarformulario {

    constructor(producto, precio, cantidad)
    {
        this.producto = producto;
        this.precio = precio;
        this.cantidad = cantidad;
    }

    validarproducto() {

        if(this.producto === ""){
            return "El producto es obligatorio";
        }

        if(this.producto.length < 4){
            return "El producto debe tener minimo 4 caracteres";
        }

        return "";
    }

    validarprecio() {

        if(this.precio === ""){
            return "El precio es obligatorio";
        }

        if(isNaN(this.precio) || this.precio <= 0){
            return "Precio invalido";
        }

        return "";
    }

    validarcantidad() {

        if(this.cantidad === ""){
            return "La cantidad es obligatoria";
        }

        if(isNaN(this.cantidad) || this.cantidad <= 0){
            return "Cantidad invalida";
        }

        return "";
    }
}

//calcular subtotal

function calcularSubtotal(precio, cantidad) {
    return precio * cantidad;
}

//IVA

function calcularIVA(subtotal) {
    return subtotal * 0.19;
}

//total a pagar

function calcularTotal(subtotal, iva) {
    return subtotal + iva;
}


//evento del formulario
document.getElementById("registroformu").addEventListener("submit", function(e)
{
    e.preventDefault();

    //captura de datos
    let producto = document.getElementById("producto").value;
    let precio = document.getElementById("precio").value;
    let cantidad = document.getElementById("cantidad").value;

    //crear objeto
    let formulario = new validarformulario(producto, precio, cantidad);

    //validaciones
    let errorproducto = formulario.validarproducto();
    let errorprecio = formulario.validarprecio();
    let errorcantidad = formulario.validarcantidad();

    //mostrar los errores
    document.getElementById("errornombre").innerHTML = errorproducto;
    document.getElementById("errorprecio").innerHTML = errorprecio;
    document.getElementById("errorcantidad").innerHTML = errorcantidad;

    //si no hay errores
    if(errorproducto === "" && errorprecio === "" && errorcantidad === "")
    {   
        let subtotal = calcularSubtotal(precio, cantidad);
        let iva = calcularIVA(subtotal);
        let total = calcularTotal(subtotal, iva);

        document.getElementById("mensaje").innerHTML = "Producto registrado exitosamente<br>Subtotal: $" + subtotal.toFixed(2) + "<br>IVA: $" + iva.toFixed(2) + "<br>Total: $" + total.toFixed(2);
        
    }
    else
    {
        document.getElementById("mensaje").innerHTML = "";
    }



});

      