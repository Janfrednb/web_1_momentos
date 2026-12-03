const USUARIO_CAJA = "cafelajota_janfred";
const CLAVE_CAJA = "Jota1312";

const calcularTotalPedido = (precio, cantidad) => {
  return precio * cantidad;
};
const calcularVuelto = (pagoCliente, totalPedido) => {
  return pagoCliente - totalPedido;
};
function abrirTurnoCaja() {
  let intentos = 0;
  let accesoConcedido = false;
  while (intentos < 3 && !accesoConcedido) {
    let usuarioIngresado = prompt("Ingresar Usuario");
    let claveIngresada = prompt("Ingresa Clave");
    intentos++;
    if (USUARIO_CAJA === usuarioIngresado && CLAVE_CAJA === claveIngresada) {
      accesoConcedido = true;
      console.log(
        "Hola Janfred, Café La Jota te da la Bienvenida, Tu caja se encuentra abierta y lista para iniciar con toda la moral!",
      );
    } else {
      console.log(
        `Usuario o clave incorrectos. Te quedan ${3 - intentos} intentos.`,
      );
    }
  }
  if (accesoConcedido) {
    return true;
  } else {
    console.log(
      "Caja bloqueada. Agotaste los 3 intentos. Comunícate con el administrador de Café La Jota.",
    );
    return false;
  }
}

function atenderCaja() {
  let opcion;
  let totalVendido = 0;
  do {
    opcion = prompt(
      "Caja Café La Jota \n1. Registrar venta \n2. Cobrar y calcular vuelto \n3. Ver total vendido \n4. Cerrar caja ",
    );
    switch (opcion) {
      case "1": {
        const precioProducto = Number(prompt("Ingresa el precio del producto"));
        const cantidadProducto = Number(
          prompt("Ingresa la cantidad de productos"),
        );
        const totalVenta = calcularTotalPedido(
          precioProducto,
          cantidadProducto,
        );
        totalVendido = totalVendido + totalVenta;
        console.log(
          `Venta registrada: $${totalVenta}. Total vendido en el turno: $${totalVendido}`,
        );
        break;
      }
      case "2": {
        const totalCobrar = Number(prompt("Ingresa el valor total a cobrar"));
        const pagoCliente = Number(prompt("¿Con cuánto paga el cliente?"));
        const vuelto = calcularVuelto(pagoCliente, totalCobrar);

        if (pagoCliente < totalCobrar) {
          console.log(
            `Pago insuficiente. Faltan $${totalCobrar - pagoCliente}.`,
          );
        } else {
          console.log(`Vuelto a entregar: $${vuelto}`);
        }
        break;
      }
      case "3":
        console.log(`Total vendido en el turno: $${totalVendido}`);
        break;
      case "4":
        console.log(
          `Caja cerrada. Total del turno: $${totalVendido}. ¡Gracias por tu jornada en Café La Jota!`,
        );
        break;
      default:
        console.log("Opción no válida");
    }
  } while (opcion !== "4");
}

function iniciarCafeteria() {
  if (abrirTurnoCaja()) {
    atenderCaja();
  }
}

iniciarCafeteria();
