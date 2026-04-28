// script.js

const dedicacion = document.getElementById("dedicacion");
const camposExtra = document.getElementById("camposExtra");

dedicacion.addEventListener("change", mostrarCampos);

function mostrarCampos() {

camposExtra.innerHTML = "";

if (dedicacion.value === "catedra") {

camposExtra.innerHTML = `

<div class="grupo">
<input type="number" id="valorHora" placeholder="Valor por hora" min="1">
<small class="error" id="errorHora"></small>
</div>

<div class="grupo">
<input type="number" id="horasMes" placeholder="Horas trabajadas en el mes" min="1" max="200">
<small class="error" id="errorHoras"></small>
</div>

`;
}

}

function limpiarErrores() {

document.querySelectorAll(".error").forEach(e => e.textContent = "");

document.querySelectorAll("input, select").forEach(campo => {
campo.classList.remove("errorInput");
});

}

function mostrarError(idCampo, idError, mensaje) {

document.getElementById(idCampo).classList.add("errorInput");
document.getElementById(idError).textContent = mensaje;

}

function calcularNomina() {

limpiarErrores();

let nombre = document.getElementById("nombre").value.trim();
let identificacion = document.getElementById("identificacion").value.trim();
let tipo = document.getElementById("dedicacion").value;
let telefono = document.getElementById("telefono").value.trim();
let email = document.getElementById("email").value.trim();
let salario = Number(document.getElementById("salario").value);

let valido = true;

const correoValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// NOMBRE
if (nombre.length < 5 || nombre.length > 25) {
mostrarError("nombre", "errorNombre", "Entre 5 y 25 caracteres");
valido = false;
}

// IDENTIFICACIÓN
if (!/^[0-9]+$/.test(identificacion) || identificacion.length < 6 || identificacion.length > 15) {
mostrarError("identificacion", "errorId", "Solo números (6 a 15 dígitos)");
valido = false;
}

// DEDICACIÓN
if (tipo === "") {
mostrarError("dedicacion", "errorTipo", "Seleccione dedicación");
valido = false;
}

// TELÉFONO
if (telefono !== "" && !/^[0-9]{1,10}$/.test(telefono)) {
mostrarError("telefono", "errorTelefono", "Máximo 10 números");
valido = false;
}

// EMAIL
if (!correoValido.test(email)) {
mostrarError("email", "errorEmail", "Correo inválido");
valido = false;
}

// SALARIO
if (salario <= 0 || isNaN(salario)) {
mostrarError("salario", "errorSalario", "Ingrese salario válido");
valido = false;
}

let total = 0;

// CÁTEDRA
if (tipo === "catedra") {

let valorHora = Number(document.getElementById("valorHora").value);
let horasMes = Number(document.getElementById("horasMes").value);

if (valorHora <= 0 || isNaN(valorHora)) {
mostrarError("valorHora", "errorHora", "Valor inválido");
valido = false;
}

if (valorHora > salario * 0.20) {
mostrarError("valorHora", "errorHora", "No supera 20% salario");
valido = false;
}

if (horasMes <= 0 || horasMes > 200 || isNaN(horasMes)) {
mostrarError("horasMes", "errorHoras", "Entre 1 y 200 horas");
valido = false;
}

total = valorHora * horasMes;
}

// MEDIO TIEMPO
if (tipo === "medio") {
total = salario + (salario * 0.35);
}

// TIEMPO COMPLETO
if (tipo === "completo") {
total = (salario * 2) + ((salario * 2) * 0.15);
}

if (!valido) return;

mostrarRecibo(nombre, identificacion, tipo, telefono, email, total);

}

function mostrarRecibo(nombre, id, tipo, telefono, email, total) {

let fecha = new Date().toLocaleDateString("es-CO");

document.getElementById("contenidoRecibo").innerHTML = `

<h2>Recibo de Caja</h2>

<p><strong>Fecha:</strong> ${fecha}</p>
<p><strong>Docente:</strong> ${nombre}</p>
<p><strong>Identificación:</strong> ${id}</p>
<p><strong>Dedicación:</strong> ${tipo.toUpperCase()}</p>
<p><strong>Teléfono:</strong> ${telefono || "No registrado"}</p>
<p><strong>Email:</strong> ${email}</p>

<p class="total">
$${total.toLocaleString("es-CO")} COP
</p>

`;

document.getElementById("modal").style.display = "flex";

}

function cerrarModal() {
document.getElementById("modal").style.display = "none";
}

function limpiarFormulario() {

document.getElementById("formulario").reset();
camposExtra.innerHTML = "";
limpiarErrores();
cerrarModal();

}