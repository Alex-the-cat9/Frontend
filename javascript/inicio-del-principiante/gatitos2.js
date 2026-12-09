let gatos = {
    marron:4,
    blanco:2,
    negro:3
};
let leer = {
    marron:"marron",
    blanco:"blanco",
    negro:"negro"
};
console.log("Bienvenido a la casa de adopcion eligue un gato");
console.log("Marrones:", gatos["marron"],"/di (marron) si lo quieres");
console.log("blancos:", gatos["blanco"], "/di (blanco) si lo quieres");
console.log("negros:", gatos["negro"], "/di (negro) si lo quieres");
let eleccion = prompt("Di tu eleccion: ");
console.log("eleguiste:", leer[eleccion], "disfruta tu gatito gracias por venir");