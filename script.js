const inputNombre = document.getElementById("nombrePasajero")
const inputEdad = document.getElementById("edadPasajero")
const inputPresupuesto = document.getElementById("presupuestoPasajero")
const selectTemporada = document.getElementById("temporada")
const selectDestino = document.getElementById("destino")
const checkboxSeguro = document.getElementById("seguroViaje")
const divResultado = document.getElementById("resultado")

const fbNombre = document.getElementById("fb-nombre")
const fbEdad = document.getElementById("fb-edad")
const fbPresupuesto = document.getElementById("fb-presupuesto")
const fbTemporada = document.getElementById("fb-temporada")
const fbDestino = document.getElementById("fb-destino")

function registrarViaje(){
    const nombre = inputNombre.value
    const edad = parseInt(inputEdad.value)
    const presupuesto = parseInt(inputPresupuesto.value)
    const temporada = selectTemporada.value
    const destino = selectDestino.value
    const seguro = checkboxSeguro.checked

    const errores =[];
    limpiarFeedbacks();

    

    if(nombre === ""){
        errores.push("El nombre del pasajero es obligatorio.")
        mostrarError("fb-nombre", "Campo obligatorio");
    }
    else{
        mostrarOk("fb-nombre", "✓")
    }

    if(isNaN(edad)){
        errores.push("La edad del pasajero es obligatorio.")
        mostrarError("fb-edad", "Campo obligatorio");
    }
    else if( edad < 18 || edad > 65){
        mostrarError("fb-edad", "Edad erronea");
    }
    else{
        mostrarOk("fb-edad", "✓");
    }

    if(isNaN(presupuesto)){
        errores.push("El minimo presupuesto es 500000.")
        mostrarError("fb-presupuesto", "Valor erroneo");
    }
    else if(presupuesto < 500000){
        errores.push("El minimo presupuesto es 500000.")
        mostrarError("fb-presupuesto", "Valor erroneo");
    }
    else{
        mostrarOk("fb-presupuesto","✓");
    }

    if(temporada === ""){
        errores.push("La tempórada es un campo obligatorio.")
        mostrarError("fb-temporada", "Campo obligatorio")
    }
    else{
        mostrarOk("fb-temporada", "✓")
    }

    if(destino === ""){
        errores.push("El destino es un campo obligatorio.")
        mostrarError("fb-destino", "Campo obligatorio")
    }
    else if(destino === "mendoza" ||destino === "cataratas"){
        errores.push("No trabajamos con estos destinos.")
        mostrarError("fb-destino", "Destino erroneo")

    }
    else{
        mostrarOk("fb-destino", "✓")
    }

    if(seguro === false){
        errores.push("Se debe aceptar el seguro.")
        mostrarError("fb-seguro", "Campo obligatorio")
    }
    else{
        mostrarOk("fb-seguro", "✓")
        
    }

if (errores.length === 0) {
divResultado.style.color  = "green";
divResultado.style.border = "1px solid green";
divResultado.style.padding = "8px";
divResultado.innerHTML = "<strong>Viaje registrado</strong><br>"
                        + "Nombre: " + nombre + "<br>"
                        + "Edad: " + edad + "<br>"
                        + "Presupuesto: " + presupuesto + "<br>"
                        + "Temporada: " + temporada + "<br>"
                        + "Destino: " + destino + "<br>"
                        + "Seguro: " + seguro + "<br>"
                        + " — " + divResumen.innerText;

} else {

divResultado.style.color  = "red";
divResultado.style.border = "1px solid red";
divResultado.style.padding = "8px";
divResultado.innerHTML = "<strong>No se pudo registrar el viaje:</strong><br>"
+ errores.join("<br>");
}

}



function limpiarFeedbacks() {
fbNombre.innerHTML = "";
fbEdad.innerHTML = "";
fbPresupuesto.innerHTML = "";
fbTemporada.innerHTML = "";
fbDestino.innerHTML = "";
fbTemporada.innerHTML = "";
divResultado.innerHTML= "";

}

function mostrarError(id, msg) {
const el = document.getElementById(id);
el.innerHTML = msg;
el.style.color = "red";
}

function mostrarOk(id, msg){
const el = document.getElementById(id);
el.innerHTML = msg;
el.style.color = "green";
}
