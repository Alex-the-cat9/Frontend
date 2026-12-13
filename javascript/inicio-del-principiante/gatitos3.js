let gatitos = {
    marron:2,
    blanco:3,
    negro:4
};
let eleccion = prompt("cual es el gatito que vas a eleguir: ");
if (eleccion === "marron") {
    gatitos.marron = gatitos.marron - 1;
    console.log("felicidades eleguiste el gatito marron");
} else if (eleccion === "blanco") {
    gatitos.blanco = gatitos.blanco - 1;
    console.log("felicidades eleguiste el gatito blanco");
} else if (eleccion === "negro") {
    gatitos.negro = gatitos.negro - 1;
    console.log("felicidades eleguiste el gatito negro");
} else {
    console.log("esa opcion no existe deves poner (marron) (blanco) (negro)");
};