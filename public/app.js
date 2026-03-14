let editandoId = null;
let tipoGrafica = "income";
let chartBalance = null;
let chartMeses = null;

function obtenerIconoCategoria(nombre){

nombre = nombre.toLowerCase();

const iconos = {

"salario":"💰",
"ahorro":"🏦",
"regalo":"🎁",
"comida":"🍔",
"alimentacion":"🍔",
"transporte":"🚗",
"gasolina":"⛽",
"entretenimiento":"🎮",
"cine":"🎬",
"ropa":"👕",
"salud":"💊",
"educacion":"📚",
"servicios":"💡",
"internet":"🌐",
"telefono":"📱"

};

return iconos[nombre] || "📁";

}

/* =============================
   LOGIN
============================= */

async function login() {

    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPass").value;
    try {

        const response = await fetch(
            "http://127.0.0.1:8000/api/login",
            {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password })
            }
        );

        const data = await response.json();

        if (response.ok) {

            alert("Login exitoso 🎉");

            const nombreMayus =
                await obtenerNombreMayus(data.user.name);

            data.user.name = nombreMayus;

            localStorage.setItem("user", JSON.stringify(data.user));
            localStorage.setItem("token", data.token);

            limpiarLogin();
            show("home");
            mostrarUsuario();
            cargarDashboard();

        } else {
            alert("Correo o contraseña incorrectos");
        }

    } catch (error) {
        console.error(error);
    }
}

/* =============================
   REGISTER
============================= */

async function register() {
    const name = document.getElementById("regName").value;
    const email = document.getElementById("regEmail").value;
    const password = document.getElementById("regPass").value;
    const password_confirmation =
        document.getElementById("regConfirm").value;
if(!email || !password || !password_confirmation){

alert("Todos los campos son obligatorios ⚠");

return;

}

if(password !== password_confirmation){

alert("Las contraseñas no coinciden ⚠");

return;

}
    const response = await fetch(
        "http://127.0.0.1:8000/api/register",
        {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                name: email,
                email,
                password,
                password_confirmation
            })
        }
    );

    const data = await response.json();

    if (response.ok) {
        alert("Usuario creado ✅");
        limpiarRegistro();
        show("login");
    } else {
        console.error(data);
    }
}

/* =============================
   SESIÓN
============================= */

function verificarSesion() {

    const token = localStorage.getItem("token");

    if (token) {
        show("home");
        mostrarUsuario();
        cargarDashboard();
    } else {
        show("login");
    }
}

function logout() {

    localStorage.removeItem("user");
    localStorage.removeItem("token");

    alert("Sesión cerrada 👋");

    show("login");

    document.getElementById("nav").classList.add("hidden");
    document.getElementById("fab").classList.add("hidden");
}

/* =============================
   API PROTEGIDA
============================= */

async function obtenerTransacciones() {

    const token = localStorage.getItem("token");

    const response = await fetch(
        "http://127.0.0.1:8000/api/transactions",
        {
            headers: {
                "Authorization": `Bearer ${token}`,
                "Accept": "application/json"
            }
        }
    );

    return await response.json();
}

/* =============================
   DASHBOARD + GRAFICA
============================= */

let chart = null;

async function cargarDashboard() {

    const transacciones = await obtenerTransacciones();

    if (!Array.isArray(transacciones)) return;

    /* aplicar filtro */
const filtradas = filtrarPorFecha(transacciones);
topCategoriasGasto(filtradas);
graficaBalance(filtradas);

pintarDashboard(filtradas);
graficaMensual(filtradas);
pintarTotalesMensuales(filtradas);
actualizarMeta();
}

function pintarDashboard(transacciones) {

let ingresos = 0;
let gastos = 0;

transacciones.forEach(t => {

    if (t.type === "income")
        ingresos += Number(t.amount);
    else
        gastos += Number(t.amount);

});

/* =============================
   CATEGORIAS
============================= */

let categorias = {};

transacciones.forEach(t => {

if(t.type !== tipoGrafica) return;

if(!t.category) return;

const nombre = t.category.name;

if(!categorias[nombre]){
categorias[nombre] = 0;
}

categorias[nombre] += Number(t.amount);

});

const categoriasLabels = Object.keys(categorias);
const categoriasData = Object.values(categorias);
let colores;

if(tipoGrafica === "income"){
colores = ["#2ecc71","#1abc9c","#16a085","#27ae60","#58d68d"];
}else{
colores = ["#e74c3c","#e67e22","#f39c12","#c0392b","#d35400"];
}

/* =============================
   BALANCE
============================= */

const balance = ingresos - gastos;

document.getElementById("saldo").innerText = `$${balance}`;

document.getElementById("txtIngresos").innerText =
    `Ingresos: $${ingresos}`;

document.getElementById("txtGastos").innerText =
    `Gastos: $${gastos}`;

pintarTotalesPorCategoria(transacciones);

/* =============================
   GRAFICA
============================= */

const ctx = document.getElementById("chartHome");

if (!ctx) return;

if (chart) chart.destroy();

chart = new Chart(ctx, {

    type: "doughnut",

    data: {

        datasets:[{
    data: categoriasData,
     backgroundColor: colores
     }],

        labels: categoriasLabels

    },

    options:{
        responsive:true,
        plugins:{
            legend:{
                position:"bottom"
            }
        }
    }

});

}

async function cargarCategorias(){

const token = localStorage.getItem("token");

const tipoSeleccionado = document.getElementById("tipo").value;

const tipo = tipoSeleccionado === "Ingreso" ? "income" : "expense";

const response = await fetch(
`http://127.0.0.1:8000/api/categories?type=${tipo}`,
{
headers:{
"Authorization":"Bearer "+token,
"Accept":"application/json"
}
}
);

const categorias = await response.json();

const contenedor = document.getElementById("listaCategorias");

if(!contenedor) return;

contenedor.innerHTML = "";

categorias.forEach(cat => {

let icono = obtenerIconoCategoria(cat.name);

contenedor.innerHTML += `

<div class="categoria" onclick="seleccionarCategoria(${cat.id},this)">
${icono}
<span>${cat.name}</span>
</div>

`;

});

}

function pintarTotalesPorCategoria(transacciones){

const contenedor = document.getElementById("totalesCategorias");

if(!contenedor) return;

let categorias = {};

transacciones.forEach(t=>{

if(!t.category) return;

const nombre = t.category.name;

if(!categorias[nombre]){
categorias[nombre] = 0;
}

categorias[nombre] += Number(t.amount);

});

contenedor.innerHTML = "";

for(const cat in categorias){

contenedor.innerHTML += `

<div class="total-categoria">

<span>${obtenerIconoCategoria(cat)} ${cat}</span>

<strong>$${categorias[cat]}</strong>

</div>

`;

}

}

/* =============================
   AGREGAR MOVIMIENTO
============================= */
async function agregar(){

const token = localStorage.getItem("token");

const tipo = document.getElementById("tipo").value;
const descripcion = document.getElementById("descripcion").value;
const monto = document.getElementById("monto").value;
const fecha = document.getElementById("fecha").value;
const categoria = document.getElementById("categoria").value;

const type = tipo === "Ingreso" ? "income" : "expense";

let url = "http://127.0.0.1:8000/api/transactions";
let metodo = "POST";

if(editandoId){
url = `http://127.0.0.1:8000/api/transactions/${editandoId}`;
metodo = "PUT";
}
if(!descripcion || !monto || !fecha || !categoria){

alert("Completa todos los campos ⚠");

return;

}

if(monto <= 0){

alert("El monto debe ser mayor a 0");

return;

}
const response = await fetch(url,{
method:metodo,
headers:{
"Authorization":"Bearer "+token,
"Content-Type":"application/json",
"Accept":"application/json"
},
body:JSON.stringify({
type:type,
amount:monto,
description:descripcion,
category_id:categoria,
transaction_date:fecha
})
});

if(response.ok){

alert(editandoId ? "Movimiento actualizado ✅" : "Movimiento guardado ✅");
limpiarFormularioMovimiento();
editandoId = null;

cargarDashboard();
cargarTransacciones();

nav("home");

}else{

const data = await response.json();
console.error(data);

}

}
/* =============================
   LISTAR MOVIMIENTOS
============================= */


async function cargarTransacciones() {

    const lista = document.getElementById("lista-movimientos");

    if (!lista) return;

    const token = localStorage.getItem("token");

    const response = await fetch(
        "http://127.0.0.1:8000/api/transactions",
        {
            headers: {
                "Authorization": `Bearer ${token}`,
                "Accept": "application/json"
            }
        }
    );

    const data = await response.json();

    lista.innerHTML = "";

    let ingresos = 0;
    let gastos = 0;

    data.forEach(t => {

        const color = t.type === "income" ? "green" : "red";

        const signo = t.type === "income" ? "+" : "-";

        if (t.type === "income") {
            ingresos += parseFloat(t.amount);
        } else {
            gastos += parseFloat(t.amount);
        }

        lista.innerHTML += `
        <div class="movimiento">

            <div class="info-mov">

                <strong>
                ${obtenerIconoCategoria(t.category?.name ?? "")}
                ${t.category?.name ?? "General"}
                </strong>

                <span>${t.description}</span>

                <span>${t.transaction_date}</span>

                <span style="color:${color}">
                ${signo} $${t.amount}
                </span>

            </div>

            <div class="acciones">

                <button class="btn-editar"
                onclick="editarMovimiento(${t.id})">
                ✏
                </button>

                <button class="btn-borrar"
                onclick="eliminarMovimiento(${t.id})">
                🗑
                </button>

            </div>

        </div>
        `;
    });

    const balance = ingresos - gastos;

    const repIngresos = document.getElementById("repIngresos");
    const repGastos = document.getElementById("repGastos");
    const repBalance = document.getElementById("repBalance");

    if (repIngresos) repIngresos.innerText = "Ingresos: $" + ingresos;
    if (repGastos) repGastos.innerText = "Gastos: $" + gastos;
    if (repBalance) repBalance.innerText = "Balanse: $" + balance;

}
async function eliminarMovimiento(id){

if(!confirm("¿Eliminar movimiento?")) return;

const token = localStorage.getItem("token");

await fetch(
`http://127.0.0.1:8000/api/transactions/${id}`,
{
method:"DELETE",
headers:{
"Authorization":"Bearer "+token,
"Accept":"application/json"
}
}
);

cargarDashboard();
cargarTransacciones();

}

/* =============================
   NAVEGACIÓN
============================= */


function nav(section, btn = null){

const screens = ["home","movimientos","add","metas","ajustes"];

screens.forEach(id=>{
document.getElementById(id).classList.add("hidden");
});

document.getElementById(section).classList.remove("hidden");

if(section === "add"){

const fecha = document.getElementById("fecha");
if(fecha) fecha.valueAsDate = new Date();

cargarCategorias();

}

if(section === "movimientos"){
cargarTransacciones();
}

if(section === "ajustes"){
cargarCategoriasAdmin();
}

if(btn){

document.querySelectorAll(".bottom-nav button")
.forEach(b=>b.classList.remove("active"));

btn.classList.add("active");

}

}
async function crearCategoriaRapida(){

const nombre = prompt("Nombre de la categoría");

if(!nombre) return;

const tipoSeleccionado = document.getElementById("tipo").value;

const tipo = tipoSeleccionado === "Ingreso" ? "income" : "expense";

const token = localStorage.getItem("token");

const response = await fetch(
"http://127.0.0.1:8000/api/categories",
{
method:"POST",
headers:{
"Authorization":"Bearer "+token,
"Content-Type":"application/json",
"Accept":"application/json"
},
body:JSON.stringify({
name:nombre,
type:tipo
})
}
);

if(response.ok){

alert("Categoría creada ✅");

cargarCategorias(); // refresca lista

}else{

console.error(await response.json());

}

}
function guardarMeta(){

const meta = document.getElementById("meta").value;

localStorage.setItem("metaAhorro", meta);

alert("Meta guardada 🎯");

actualizarMeta();

}
async function actualizarMeta(){

const meta = localStorage.getItem("metaAhorro");

if(!meta) return;

const transacciones = await obtenerTransacciones();

let ahorro = 0;

transacciones.forEach(t=>{

if(t.type === "income"){
ahorro += Number(t.amount);
}

});

const progreso = Math.min((ahorro/meta)*100,100);

document.getElementById("metaTexto").innerText =
`Ahorrado $${ahorro} de $${meta}`;

document.getElementById("metaBarra").style.width =
progreso+"%";

}

/* =============================
   SHOW
============================= */

function show(section) {
    limpiarLogin();
    limpiarRegistro();
    const screens = [
        "login",
        "register",
        "home",
        "movimientos",
        "add",
        "metas",
        "ajustes"
    ];

    screens.forEach(id => {
        const el = document.getElementById(id);
        if (el) el.classList.add("hidden");
    });

    document.getElementById(section)
        .classList.remove("hidden");

    if (section === "home") {
        document.getElementById("nav")
            .classList.remove("hidden");
        document.getElementById("fab")
            .classList.remove("hidden");
    }
}

/* =============================
   USUARIO
============================= */

async function obtenerNombreMayus(nombre) {

    const response =
        await fetch(`http://127.0.0.1:8000/api/usuario/${nombre}`);

    const data = await response.json();

    return data.nombre_mayusculas;
}

function mostrarUsuario() {

    const user =
        JSON.parse(localStorage.getItem("user"));

    if (user) {
        document.getElementById("usuarioNombre")
            .innerText = "Sesión: " + user.name;
    }
}

/* =============================
   CATEGORIAS
============================= */


function changeType(){
cargarCategorias();

}
async function nuevaCategoria(){

const nombre = prompt("Nombre de la categoría:");

if(!nombre) return;

const tipo = prompt("Tipo: income o expense");

if(!tipo) return;

const token = localStorage.getItem("token");

await fetch("http://127.0.0.1:8000/api/categories",{

method:"POST",

headers:{
"Authorization":"Bearer "+token,
"Content-Type":"application/json",
"Accept":"application/json"
},

body:JSON.stringify({
name:nombre,
type:tipo
})

});

cargarCategoriasAdmin();

}

function seleccionarCategoria(nombre, elemento) {

    document.getElementById("categoria").value = nombre;

    document.querySelectorAll(".categoria").forEach(c => {
        c.classList.remove("activa");
    });

    elemento.classList.add("activa");
}
async function eliminarCategoria(id){

if(!confirm("¿Eliminar categoría?")) return;

const token = localStorage.getItem("token");

await fetch(
`http://127.0.0.1:8000/api/categories/${id}`,
{
method:"DELETE",
headers:{
"Authorization":"Bearer "+token
}
});

cargarCategoriasAdmin();

}
async function editarCategoria(id){

const nombre = prompt("Nuevo nombre");

if(!nombre) return;

const token = localStorage.getItem("token");

await fetch(
`http://127.0.0.1:8000/api/categories/${id}`,
{
method:"PUT",
headers:{
"Authorization":"Bearer "+token,
"Content-Type":"application/json"
},
body:JSON.stringify({name:nombre})
});

cargarCategoriasAdmin();

}
async function cargarCategoriasAdmin(){

const token = localStorage.getItem("token");

const response = await fetch(
"http://127.0.0.1:8000/api/categories",
{
headers:{
"Authorization":"Bearer "+token,
"Accept":"application/json"
}
}
);

const categorias = await response.json();

const contenedor = document.getElementById("listaCategoriasAdmin");

if(!contenedor) return;

contenedor.innerHTML = "";

categorias.forEach(cat => {

contenedor.innerHTML += `
<div class="item">

<strong>${cat.name}</strong>

<button class="btn-editar" onclick="editarCategoria(${cat.id})">✏</button>
<button class="btn-borrar" onclick="eliminarCategoria(${cat.id})">🗑</button>

</div>
`;

});

}

/* =============================
   EDITAR MOVIMIENTO
============================= */

async function editarMovimiento(id){

const token = localStorage.getItem("token");

const response = await fetch(
`http://127.0.0.1:8000/api/transactions/${id}`,
{
headers:{
"Authorization":"Bearer "+token,
"Accept":"application/json"
}
}
);

const t = await response.json();

editandoId = id;

document.getElementById("descripcion").value = t.description;
document.getElementById("monto").value = t.amount;
document.getElementById("fecha").value = t.transaction_date;
document.getElementById("categoria").value = t.category_id;

if(t.type === "income"){
document.getElementById("tipo").value = "Ingreso";
}else{
document.getElementById("tipo").value = "Gasto";
}

/* abre pantalla de editar */
nav("add");

}
function cambiarGrafica(tipo){

tipoGrafica = tipo;

document.querySelectorAll(".tab").forEach(b=>{
b.classList.remove("active");
});

if(tipo === "income"){
document.getElementById("tabIngresos").classList.add("active");
}else{
document.getElementById("tabGastos").classList.add("active");
}

cargarDashboard();

}
function filtrarPorFecha(transacciones){

const filtro = document.getElementById("filtroFecha")?.value;

if(!filtro || filtro === "todos") return transacciones;

const hoy = new Date();

return transacciones.filter(t=>{

const fecha = new Date(t.transaction_date);

/* ESTA SEMANA */

if(filtro === "semana"){

const inicioSemana = new Date(hoy);
inicioSemana.setDate(hoy.getDate() - hoy.getDay());

return fecha >= inicioSemana;

}

/* ESTE MES */

if(filtro === "mes"){

return fecha.getMonth() === hoy.getMonth() &&
fecha.getFullYear() === hoy.getFullYear();

}

/* MES ANTERIOR */

if(filtro === "mes_anterior"){

const mesAnterior = new Date(hoy.getFullYear(), hoy.getMonth()-1);

return fecha.getMonth() === mesAnterior.getMonth() &&
fecha.getFullYear() === mesAnterior.getFullYear();

}

/* HACE 2 MESES */

if(filtro === "mes_2"){

const mes2 = new Date(hoy.getFullYear(), hoy.getMonth()-2);

return fecha.getMonth() === mes2.getMonth() &&
fecha.getFullYear() === mes2.getFullYear();

}

/* ESTE AÑO */

if(filtro === "anio"){

return fecha.getFullYear() === hoy.getFullYear();

}

return true;

});

}
function graficaBalance(transacciones){

let ingresos = 0;
let gastos = 0;

transacciones.forEach(t=>{

if(t.type === "income"){
ingresos += Number(t.amount);
}else{
gastos += Number(t.amount);
}

});

const ctx = document.getElementById("chartBalance");

if(!ctx) return;

/* destruir gráfica anterior */
if(chartBalance) chartBalance.destroy();

chartBalance = new Chart(ctx,{

type:"bar",

data:{
labels:["Ingresos","Gastos"],
datasets:[{
data:[ingresos,gastos],
backgroundColor:["#2ecc71","#e74c3c"]
}]
},

options:{
responsive:true,
plugins:{
legend:{
position:"bottom"
}
}
}

});

}
function topCategoriasGasto(transacciones){

let categorias = {};

transacciones.forEach(t=>{

if(t.type !== "expense") return;
if(!t.category) return;

const nombre = t.category.name;

if(!categorias[nombre]){
categorias[nombre] = 0;
}

categorias[nombre] += Number(t.amount);

});

const top = Object.entries(categorias)
.sort((a,b)=>b[1]-a[1])
.slice(0,3);

const contenedor = document.getElementById("topGastos");

if(!contenedor) return;

contenedor.innerHTML = "<h3>Top gastos</h3>";

top.forEach(c=>{

contenedor.innerHTML += `
<div>
${c[0]} - $${c[1]}
</div>
`;

});

}
function limpiarFormularioMovimiento(){

document.getElementById("descripcion").value = "";
document.getElementById("monto").value = "";
document.getElementById("categoria").value = "";

const fecha = document.getElementById("fecha");
if(fecha) fecha.valueAsDate = new Date();

/* quitar selección visual de categorías */

document.querySelectorAll(".categoria").forEach(c=>{
c.classList.remove("activa");
});

}
function calcularTotalesMensuales(transacciones){

let meses = {};

transacciones.forEach(t=>{

const fecha = new Date(t.transaction_date);

const mes = fecha.getFullYear()+"-"+(fecha.getMonth()+1);

if(!meses[mes]){
meses[mes] = {ingresos:0,gastos:0};
}

if(t.type === "income"){
meses[mes].ingresos += Number(t.amount);
}else{
meses[mes].gastos += Number(t.amount);
}

});

return meses;

}


function graficaMensual(transacciones){

const datos = calcularTotalesMensuales(transacciones);

const labels = [];
const gastos = [];
const ingresos = [];

for(const mes in datos){

labels.push(mes);
gastos.push(datos[mes].gastos);
ingresos.push(datos[mes].ingresos);

}

const ctx = document.getElementById("chartMeses");

if(!ctx) return;

if(chartMeses) chartMeses.destroy();

chartMeses = new Chart(ctx,{

type:"line",

data:{
labels:labels,
datasets:[

{
label:"Ingresos",
data:ingresos
},

{
label:"Gastos",
data:gastos
}

]

},

options:{
responsive:true
}

});

}
function agregarRecordatorio(){

const texto = document.getElementById("recordatorioTexto").value;
const fecha = document.getElementById("recordatorioFecha").value;

if(!texto || !fecha){

alert("Completa el recordatorio");

return;

}

let recordatorios = JSON.parse(localStorage.getItem("recordatorios") || "[]");

recordatorios.push({texto,fecha});

localStorage.setItem("recordatorios",JSON.stringify(recordatorios));

mostrarRecordatorios();

}
function mostrarRecordatorios(){

const contenedor = document.getElementById("listaRecordatorios");

if(!contenedor) return;

const recordatorios = JSON.parse(localStorage.getItem("recordatorios") || "[]");

contenedor.innerHTML = "";

recordatorios.forEach(r=>{

contenedor.innerHTML += `

<div class="item">

<strong>${r.texto}</strong>
<small>${r.fecha}</small>

</div>

`;

});

}
function pintarTotalesMensuales(transacciones){

const contenedor = document.getElementById("totalesMeses");

if(!contenedor) return;

const meses = calcularTotalesMensuales(transacciones);

contenedor.innerHTML = "";

for(const mes in meses){

const ingresos = meses[mes].ingresos;
const gastos = meses[mes].gastos;

contenedor.innerHTML += `

<div class="item">

<strong>${nombreMes(mes)}</strong>

<div class="totales">

<span class="ingreso">Ingresos: $${ingresos}</span>

<span class="gasto">Gastos: $${gastos}</span>

</div>

</div>

`;

}

}
function nombreMes(fecha){

const meses = [
"Enero","Febrero","Marzo","Abril",
"Mayo","Junio","Julio","Agosto",
"Septiembre","Octubre","Noviembre","Diciembre"
];

const partes = fecha.split("-");

return meses[partes[1]-1]+" "+partes[0];

}
if("serviceWorker" in navigator){

navigator.serviceWorker.register("/sw.js")
.then(()=>console.log("SW registrado"));

}
function mostrarPantalla(id){

document.querySelectorAll(".pantalla").forEach(p=>{

p.classList.add("hidden");

});

document.getElementById(id).classList.remove("hidden");

}
function limpiarLogin(){

document.getElementById("loginEmail").value = "";
document.getElementById("loginPass").value = "";

}
function limpiarRegistro(){

document.getElementById("regName").value = "";
document.getElementById("regEmail").value = "";
document.getElementById("regPass").value = "";
document.getElementById("regConfirm").value = "";

}

/* =============================
   INIT APP
============================= */

window.onload = verificarSesion;
mostrarRecordatorios();