// Muestra el número de años seleccionado en el control de rango.
var plazo = document.getElementById("plazo");
var plazoValor = document.getElementById("plazoValor");

plazo.oninput = function () {
  plazoValor.textContent = plazo.value;
};

// Calcula la edad del cliente.
function calcularEdad(fechaNacimiento) {
  var hoy = new Date();
  var nacimiento = new Date(fechaNacimiento + "T00:00:00");
  var edad = hoy.getFullYear() - nacimiento.getFullYear();

  if (
    hoy.getMonth() < nacimiento.getMonth() ||
    (hoy.getMonth() == nacimiento.getMonth() && hoy.getDate() < nacimiento.getDate())
  ) {
    edad = edad - 1;
  }

  return edad;
}

// Calcula los datos del crédito.
function calcularCredito() {
  var correo = document.getElementById("correo").value;
  var nombre = document.getElementById("nombre").value;
  var fechaNacimiento = document.getElementById("fechaNacimiento").value;
  var salario = parseFloat(document.getElementById("salario").value);
  var tasaAnual = parseFloat(document.getElementById("tasaInteres").value);
  var plazoAnios = parseInt(document.getElementById("plazo").value);
  var valorVivienda = parseFloat(document.getElementById("valorVivienda").value);
  var montoSolicitado = parseFloat(document.getElementById("montoSolicitar").value);

  // Validación básica para que no queden campos vacíos.
  if (
    correo == "" || nombre == "" || fechaNacimiento == "" ||
    isNaN(salario) || isNaN(tasaAnual) ||
    isNaN(valorVivienda) || isNaN(montoSolicitado)
  ) {
    alert("Debe completar todos los datos.");
    return;
  }

  // Validación básica de los valores numéricos.
  if (salario < 0 || tasaAnual <= 0 || valorVivienda <= 0 || montoSolicitado <= 0) {
    alert("Revise los valores ingresados.");
    return;
  }

  // El monto solicitado no puede superar el 80% del valor de la vivienda.
  if (montoSolicitado > valorVivienda * 0.80) {
    alert("El monto a solicitar no puede ser mayor al 80% del valor de la vivienda.");
    return;
  }

  var tasaMensual = tasaAnual / 12;
  var plazoMeses = plazoAnios * 12;

  // Fórmula del pago mensual indicada en el enunciado.
  var pagoMensual =
    (montoSolicitado * (tasaMensual / 100) * Math.pow(1 + (tasaMensual / 100), plazoMeses)) /
    (Math.pow(1 + (tasaMensual / 100), plazoMeses) - 1);

  // El salario mínimo requerido se obtiene dividiendo la cuota entre 0.40.
  var salarioMinimo = pagoMensual / 0.40;

  // Porcentaje del valor de la vivienda que se está financiando.
  var porcentajeFinanciar = (montoSolicitado / valorVivienda) * 100;

  document.getElementById("pagoMensual").value = pagoMensual.toFixed(2);
  document.getElementById("salarioRequerido").value = salarioMinimo.toFixed(2);
  document.getElementById("porcentajeFinanciar").textContent = porcentajeFinanciar.toFixed(2) + "%";

  if (salario >= salarioMinimo) {
    document.getElementById("mensajeSalario").textContent = "Monto de salario suficiente para el crédito";
  } else {
    document.getElementById("mensajeSalario").textContent = "Monto de salario insuficiente";
  }

  var edad = calcularEdad(fechaNacimiento);

  if (edad > 22 && edad < 55) {
    document.getElementById("mensajeEdad").textContent = "Cliente con edad suficiente para crédito";
  } else {
    document.getElementById("mensajeEdad").textContent = "Cliente no califica para crédito por edad";
  }

  // Guarda los datos para que aparezcan de nuevo al volver a abrir la página.
  localStorage.setItem("correo", correo);
  localStorage.setItem("nombre", nombre);
  localStorage.setItem("fechaNacimiento", fechaNacimiento);
  localStorage.setItem("salario", salario);
  localStorage.setItem("tasaAnual", tasaAnual);
  localStorage.setItem("plazoAnios", plazoAnios);
  localStorage.setItem("valorVivienda", valorVivienda);
  localStorage.setItem("montoSolicitado", montoSolicitado);
}

// Función de interés indicada en el enunciado.
function interes(tasaMensual, mes, pagoMensual, montoSolicitado) {
  var vInteres = 0;
  var amortiza = montoSolicitado;

  for (var i = 1; i <= mes; i++) {
    vInteres = amortiza * (tasaMensual / 100);
    amortiza = amortiza - (pagoMensual - vInteres);
  }

  return vInteres;
}

// Genera la tabla de proyección del crédito.
function mostrarProyeccion() {
  if (document.getElementById("pagoMensual").value == "") {
    alert("Primero debe presionar el botón Calcular.");
    return;
  }

  var tasaAnual = parseFloat(document.getElementById("tasaInteres").value);
  var plazoAnios = parseInt(document.getElementById("plazo").value);
  var montoSolicitado = parseFloat(document.getElementById("montoSolicitar").value);

  var tasaMensual = tasaAnual / 12;
  var plazoMeses = plazoAnios * 12;

  var pagoMensual =
    (montoSolicitado * (tasaMensual / 100) * Math.pow(1 + (tasaMensual / 100), plazoMeses)) /
    (Math.pow(1 + (tasaMensual / 100), plazoMeses) - 1);

  var saldo = montoSolicitado;

  var tabla = '<table class="table table-bordered">';
  tabla += '<thead class="table-primary">';
  tabla += '<tr><th colspan="5" class="text-center">Proyección de Crédito</th></tr>';
  tabla += '<tr>';
  tabla += '<th>Mes</th>';
  tabla += '<th>Pago Mensual</th>';
  tabla += '<th>Intereses</th>';
  tabla += '<th>Amortización</th>';
  tabla += '<th>Saldo</th>';
  tabla += '</tr>';
  tabla += '</thead>';
  tabla += '<tbody>';

  for (var mes = 1; mes <= plazoMeses; mes++) {
    var montoInteres = interes(tasaMensual, mes, pagoMensual, montoSolicitado);
    var amortizacion = pagoMensual - montoInteres;
    saldo = saldo - amortizacion;

    if (saldo < 0.01) {
      saldo = 0;
    }

    tabla += '<tr>';
    tabla += '<td>' + mes + '</td>';
    tabla += '<td>' + pagoMensual.toFixed(2) + '</td>';
    tabla += '<td>' + montoInteres.toFixed(2) + '</td>';
    tabla += '<td>' + amortizacion.toFixed(2) + '</td>';
    tabla += '<td>' + saldo.toFixed(2) + '</td>';
    tabla += '</tr>';
  }

  tabla += '</tbody>';
  tabla += '</table>';

  document.getElementById("proyeccion").innerHTML = tabla;
}

// Carga automáticamente los datos guardados en LocalStorage.
window.onload = function () {
  if (localStorage.getItem("correo") != null) {
    document.getElementById("correo").value = localStorage.getItem("correo");
    document.getElementById("nombre").value = localStorage.getItem("nombre");
    document.getElementById("fechaNacimiento").value = localStorage.getItem("fechaNacimiento");
    document.getElementById("salario").value = localStorage.getItem("salario");
    document.getElementById("tasaInteres").value = localStorage.getItem("tasaAnual");
    document.getElementById("plazo").value = localStorage.getItem("plazoAnios");
    document.getElementById("valorVivienda").value = localStorage.getItem("valorVivienda");
    document.getElementById("montoSolicitar").value = localStorage.getItem("montoSolicitado");
    document.getElementById("plazoValor").textContent = localStorage.getItem("plazoAnios");
  }
};
