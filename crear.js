// objeto de ejemplo
const usuario = {
    nombre: "Carmen",
    carrera: "Sistemas",
    semestre: 8
};

// convertir a texto (string) usando JSON.stringify
const usuarioTexto = JSON.stringify(usuario);

// se guarda en el localStorage con la llave "datosUsuario"
localStorage.setItem("datosUsuario", usuarioTexto);

console.log("Datos guardados correctamente.");