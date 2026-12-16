function ver_descuento(precio) {
    let resultado = 0;
    for (let sumar of precio) {
        resultado += sumar;
    };
    if (resultado >= 100) {
        resultado = resultado * 0.90;
        return "Se le iso un descuento del 10%, Total pagar:" + resultado;
    } else {
        return "No se le iso un descuento porque para el descuento deve superar minimo 100 de las compras, Total pagar:" + resultado;
    }
};
console.log(ver_descuento([50, 10, 20, 20]))