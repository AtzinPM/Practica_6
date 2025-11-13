var registro = "<tr><th>Nombre del Juego</th><th>Publisher</th><th>Consola</th><th>Estado</th><th>Fecha adquisición</th><th>Portada</th></tr>";
var estilo = 0;

function registrar() {
  // Obtener los elementos
  var nombre = document.getElementById("nombre");
  var pub = document.getElementById("pub");
  var xone = document.getElementById("xone");
  var ps3 = document.getElementById("ps3");
  var wii = document.getElementById("wii");
  var nuevo = document.getElementById("nuevo");
  var usado = document.getElementById("usado");
  var fecha = document.getElementById("fecha");
  var portada = document.getElementById("portada");

  // --- Reset de estilos de error (solo elimina de los campos individuales)
  [nombre, pub, fecha, portada, xone, ps3, wii, nuevo, usado].forEach(e => {
    e.classList.remove("input-error");
  });

  var errores = [];

  // === Validaciones ===
  if (nombre.value.trim() === "") {
    errores.push("Nombre");
    nombre.classList.add("input-error");
  }

  if (pub.value.trim() === "") {
    errores.push("Publisher");
    pub.classList.add("input-error");
  }

  if (!xone.checked && !ps3.checked && !wii.checked) {
    errores.push("Consola");
    [xone, ps3, wii].forEach(e => e.classList.add("input-error"));
  }

  if (!nuevo.checked && !usado.checked) {
    errores.push("Estado");
    [nuevo, usado].forEach(e => e.classList.add("input-error"));
  }

  if (fecha.value === "") {
    errores.push("Fecha de adquisición");
    fecha.classList.add("input-error");
  }

  if (portada.value === "") {
    errores.push("Portada");
    portada.classList.add("input-error");
  }

  // Si hay errores, alertar y salir
  if (errores.length > 0) {
    alert("Debes llenar todos los campos antes de registrar.\nFaltan: " + errores.join(", "));
    return;
  }

  // --- Si todo está correcto, continuar ---
  if (estilo % 2 == 0) registro += "<tr class='renglon1'>";
  else registro += "<tr class='renglon2'>";

  registro += "<td>" + nombre.value.trim() + "</td>";
  registro += "<td>" + pub.value.trim() + "</td>";

  // Consolas seleccionadas
  var consolas = [];
  if (xone.checked) consolas.push("XBOX ONE");
  if (ps3.checked) consolas.push("PS3");
  if (wii.checked) consolas.push("Wii");
  registro += "<td>" + consolas.join(", ") + "</td>";

  var estado = nuevo.checked ? "Nuevo" : "Usado";
  registro += "<td>" + estado + "</td>";
  registro += "<td>" + fecha.value + "</td>";

  var nombreArchivo = portada.value.split("\\").pop();
  registro += "<td>" + nombreArchivo + "</td>";

  registro += "</tr>";
  document.getElementById("consolas").innerHTML = registro;

  // Limpiar campos
  nombre.value = "";
  pub.value = "";
  xone.checked = false;
  ps3.checked = false;
  wii.checked = false;
  nuevo.checked = false;
  usado.checked = false;
  fecha.value = "";
  portada.value = "";

  estilo++;
}
