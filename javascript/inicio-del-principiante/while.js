let numero_secreto = 7;
let intentos = 0;
let respuesta_user = Number(prompt("adivina el numero del 1 al 10"));

while (respuesta_user !== numero_secreto) {
    intentos++;
    if (respuesta_user > numero_secreto) {
        alert("es mas pequeño");
    }
    else {
        alert("es mas grande")
    }
    respuesta_user = Number(prompt("intenta otra vez"));
}

alert("LO ADIVINASTE en " + (intentos + 1) + " intentos");
