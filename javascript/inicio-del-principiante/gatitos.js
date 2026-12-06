let casa_de_adopcion = {marrones:3, negros:2, blancos:4};
for (const [color, cantidad] of Object.entries(casa_de_adopcion)) {
    alert("deves poner un color para llevarte a un gatito ejem marron, negro, blanco");
    console.log("que gatito desea llevar?");
    console.log("marron ay", casa_de_adopcion["marrones"]);
    console.log("negros ay", casa_de_adopcion["negros"]);
    console.log("blancos ay", casa_de_adopcion["blancos"]);
    let eleccion = prompt("di su color: ");
    if (eleccion === "marron") {
        if (cantidad <= 0) {
            alert("lamentamos mucho se acabaron los gatitos de color marron");
            console.log("lamentamos mucho se acabaron los gatitos de color marron");
        } else {
            alert("BIEN gatitos de color marron estan disponibles que tenga un buen dia");
            console.log("BIEN gatitos de color marron estan disponibles que tenga un buen dia");
            casa_de_adopcion["marrones"] -=1;
        }
    }
    if (eleccion === "negro") {
        if (cantidad <= 0) {
            alert("lamentamos mucho se acabaron los gatitos de color marron");
            console.log("lamentamos mucho se acabaron los gatitos de color negro");
        } else {
            alert("BIEN gatitos de color negro estan disponibles que tenga un buen dia");
            console.log("BIEN gatitos de color negro estan disponibles que tenga un buen dia");
            casa_de_adopcion["negros"] -=1;
        }
    }
    if (eleccion === "blanco") {
        if (cantidad <= 0) {
            alert("lamentamos mucho se acabaron los gatitos de color blanco");
            console.log("lamentamos mucho se acabaron los gatitos de color blanco");
        } else {
            alert("BIEN gatitos de color blanco estan disponibles que tenga un buen dia");
            console.log("BIEN gatitos de color blanco estan disponibles que tenga un buen dia");
            casa_de_adopcion["blancos"] -=1;
        }
    }
}