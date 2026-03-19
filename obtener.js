//  para obtener el dato usando la llave "datosUsuario"
const datoRecuperado = localStorage.getItem("datosUsuario");

// Valida si el dato existe (si no es null)
if (datoRecuperado !== null) {
    
    const usuarioObjeto = JSON.parse(datoRecuperado);
    
    console.log("Dato recuperado con éxito:");
    console.log(usuarioObjeto);
    console.log("Nombre del usuario:", usuarioObjeto.nombre);

} else {
    console.log("No se encontró ninguna información con esa llave.");
}