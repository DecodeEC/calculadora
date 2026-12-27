// Referencia a la pantalla y memoria de la calculadora
const pantalla = document.querySelector("#pantalla");

let valorActual = "0";
let valorAnterior = null;
let operador = null;
let esperandoNumero = false;

// Muestra en pantalla el valor guardado
function actualizarPantalla() {
  pantalla.value = valorActual;
}

// Añade un dígito al número que se está escribiendo
function introducirNumero(numero) {
  if (esperandoNumero) {
    valorActual = numero;
    esperandoNumero = false;
  } else {
    valorActual = valorActual === "0" ? numero : valorActual + numero;
  }
  actualizarPantalla();
}

// Añade el punto decimal si aún no hay uno
function introducirDecimal() {
  if (esperandoNumero) {
    valorActual = "0.";
    esperandoNumero = false;
  } else if (!valorActual.includes(".")) {
    valorActual += ".";
  }
  actualizarPantalla();
}

// Motor de cálculo: devuelve null si se divide entre cero
function calcular(a, b, op) {
  switch (op) {
    case "+": return a + b;
    case "-": return a - b;
    case "*": return a * b;
    case "/": return b === 0 ? null : a / b;
    default: return b;
  }
}

// Guarda el primer número y el operador elegido
function elegirOperador(nuevoOperador) {
  const numeroActual = parseFloat(valorActual);

  if (valorAnterior === null) {
    valorAnterior = numeroActual;
  } else if (operador && !esperandoNumero) {
    const resultado = calcular(valorAnterior, numeroActual, operador);
    if (resultado === null) return mostrarError();
    valorAnterior = resultado;
    valorActual = String(resultado);
    actualizarPantalla();
  }

  operador = nuevoOperador;
  esperandoNumero = true;
}

// Calcula el resultado final al pulsar =
function igual() {
  if (operador === null || valorAnterior === null) return;

  const resultado = calcular(valorAnterior, parseFloat(valorActual), operador);
  if (resultado === null) return mostrarError();

  valorActual = String(Math.round(resultado * 1e10) / 1e10);
  valorAnterior = null;
  operador = null;
  esperandoNumero = true;
  actualizarPantalla();
}

// Reinicia la calculadora
function limpiar() {
  valorActual = "0";
  valorAnterior = null;
  operador = null;
  esperandoNumero = false;
  actualizarPantalla();
}

// Borra el último dígito escrito
function borrar() {
  if (esperandoNumero) return;
  valorActual = valorActual.length > 1 ? valorActual.slice(0, -1) : "0";
  actualizarPantalla();
}

function mostrarError() {
  valorActual = "Error";
  valorAnterior = null;
  operador = null;
  esperandoNumero = true;
  actualizarPantalla();
}

// Clics en el teclado: un solo escuchador para todos los botones
document.querySelector(".teclas").addEventListener("click", (evento) => {
  const boton = evento.target.closest("button");
  if (!boton) return;

  if (boton.dataset.numero) {
    introducirNumero(boton.dataset.numero);
  } else if (boton.dataset.operador) {
    elegirOperador(boton.dataset.operador);
  } else if (boton.dataset.accion === "decimal") {
    introducirDecimal();
  } else if (boton.dataset.accion === "igual") {
    igual();
  } else if (boton.dataset.accion === "limpiar") {
    limpiar();
  } else if (boton.dataset.accion === "borrar") {
    borrar();
  }
});

// Soporte de teclado físico
document.addEventListener("keydown", (evento) => {
  const tecla = evento.key;

  if (/^[0-9]$/.test(tecla)) {
    introducirNumero(tecla);
  } else if (["+", "-", "*", "/"].includes(tecla)) {
    elegirOperador(tecla);
  } else if (tecla === "." || tecla === ",") {
    introducirDecimal();
  } else if (tecla === "Enter" || tecla === "=") {
    igual();
  } else if (tecla === "Escape") {
    limpiar();
  } else if (tecla === "Backspace") {
    borrar();
  }
});