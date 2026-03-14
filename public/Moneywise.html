<!DOCTYPE html>

<html lang="es">

<head>
<meta charset="UTF-8">
<title>MONEYWISE</title>
<meta name="viewport" content="width=device-width, initial-scale=1.0">

<script src="https://cdn.jsdelivr.net/npm/chart.js"></script>

<link rel="stylesheet" href="styles.css">
<link rel="manifest" href="/manifest.json">
<meta name="theme-color" content="#00f5ff">
</head>

<body>

<div class="app">

<!-- ================= LOGIN ================= -->

<div id="login" class="pantalla">

<div class="card">

<h1>MONEYWISE</h1>
<p style="text-align:center">Control inteligente de tus finanzas</p>

<input id="loginEmail" placeholder="Correo">
<input id="loginPass" type="password" placeholder="Contraseña">

<button onclick="login()">Iniciar sesión</button> <button class="back" onclick="show('register')">Crear cuenta</button>

</div>

</div>

<!-- ================= REGISTRO ================= -->

<div id="register" class="pantalla hidden">

<div class="card">

<h2>Registro</h2>

<input id="regName" placeholder="Nombre">
<input id="regEmail" placeholder="Correo">
<input id="regPass" type="password" placeholder="Contraseña">
<input id="regConfirm" type="password" placeholder="Confirmar contraseña">

<button onclick="register()">Registrar</button> <button class="back" onclick="show('login')">Regresar</button>

</div>

</div>

<!-- ================= HOME ================= -->

<div id="home" class="pantalla hidden">

<div class="header">

<div class="balance" id="saldo">$0</div>
<small>Balance total</small>

<div class="totales">
<span id="txtIngresos">Ingresos: $0</span>
<span id="txtGastos">Gastos: $0</span>
</div>

</div>
<div class="filtro-fecha">

<select id="filtroFecha" onchange="cargarDashboard()">

<option value="todos">Todo</option>
<option value="semana">Esta semana</option>
<option value="mes">Este mes</option>
<option value="mes_anterior">Mes anterior</option>
<option value="mes_2">Hace 2 meses</option>
<option value="anio">Este año</option>

</select>

</div>

<div class="card">

<div class="tabs-grafica">

<button id="tabIngresos" class="tab active" onclick="cambiarGrafica('income')">
Ingresos
</button>

<button id="tabGastos" class="tab" onclick="cambiarGrafica('expense')">
Gastos
</button>

</div>

<canvas id="chartHome"></canvas>

</div>
<div id="topGastos"></div>
<canvas id="chartBalance"></canvas>
<canvas id="chartMeses"></canvas>
<div class="card">

<h3>Totales mensuales</h3>

<div id="totalesMeses"></div>

</div>
</div>

<!-- ================= MOVIMIENTOS ================= -->

<div id="movimientos" class="hidden">

<div class="card">

<h3>Movimientos</h3>
<div id="lista-movimientos"></div>

</div>

<div class="card">

<h3>Balance total</h3>

<p id="repIngresos">Ingresos: $0</p>
<p id="repGastos">Gastos: $0</p>
<p id="repBalance"><b>Balance: $0</b></p>

</div>

<div class="card">

<h3>Totales por categoría</h3>
<div id="totalesCategorias"></div>

</div>

</div>

<!-- ================= AGREGAR ================= -->

<div id="add" class="hidden">

<div class="card">

<h3>Nuevo movimiento</h3>

<select id="tipo" onchange="changeType()">
<option>Ingreso</option>
<option>Gasto</option>
</select>

<input type="hidden" id="categoria">

<!-- TITULO + BOTON -->
<div class="titulo-categorias">

<h4>Categorías</h4>

</div>

<!-- CATEGORIAS DINAMICAS --> 
<div class="categorias-grid" id="listaCategorias"></div>
<div class="categoria agregar-categoria" onclick="crearCategoriaRapida()">
    <span class="icono-plus">+</span>
    <span>Agregar</span>
</div>
<input id="descripcion" type="text" placeholder="Descripción">
<input id="monto" type="number" min="1" step="0.01" placeholder="Monto">
<input id="fecha" type="date">

<button onclick="agregar()">Guardar</button>

</div>

</div>


<!-- ================= METAS ================= -->

<div id="metas" class="pantalla hidden">

<div class="card">

<h3>Meta de ahorro</h3>

<input id="meta" type="number" placeholder="Monto objetivo">

<button onclick="guardarMeta()">Guardar meta</button>

<p id="metaTexto"></p>

<div class="progress">
<div id="metaBarra"></div>
</div>

</div>
<div class="card">

<h3>Recordatorios</h3>

<input id="recordatorioTexto" placeholder="Ej: pagar internet">

<input id="recordatorioFecha" type="date">

<button onclick="agregarRecordatorio()">Agregar</button>

<div id="listaRecordatorios"></div>

</div>

</div>

<!-- ================= AJUSTES ================= -->

<div id="ajustes" class="pantalla hidden">

<div class="card">

<h3>Ajustes</h3>

<p id="usuarioNombre"></p>

<button onclick="logout()">Cerrar sesión</button>

</div>
<div class="card">

<h3>Categorías</h3>

<div id="listaCategoriasAdmin"></div>

<button onclick="nuevaCategoria()">+ Nueva categoría</button>
</div>
</div>

<!-- ================= BOTÓN FLOTANTE ================= -->

<div class="fab hidden" id="fab" onclick="nav('add')">+</div>

<!-- ================= MENÚ INFERIOR ================= -->

<div class="bottom-nav hidden" id="nav">

<button onclick="nav('home',this)" class="active">
🏠<br>Inicio
</button>

<button onclick="nav('movimientos',this)">
📄<br>Mov
</button>

<button onclick="nav('metas',this)">
🎯<br>Meta
</button>

<button onclick="nav('ajustes',this)">
⚙️<br>Ajustes
</button>

</div>

</div>

<script src="app.js"></script>


</body>

</html>
