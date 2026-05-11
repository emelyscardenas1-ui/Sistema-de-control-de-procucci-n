var operario = '';
var producto = '';
var costoUnitario = 0;
var dias = [];
var diaNum = 1;

function iniciar() {
  operario = document.getElementById('operario').value.trim();
  producto  = document.getElementById('producto').value.trim().toUpperCase();

  if (!operario || !producto) {
    alert('Por favor completa todos los campos.');
    return;
  }

  switch (producto) {
    case 'A': costoUnitario = 5000;  break;
    case 'B': costoUnitario = 7000;  break;
    case 'C': costoUnitario = 10000; break;
    default:
      alert('Producto no válido. Escribe A, B o C.');
      return;
  }

  document.getElementById('form-inicio').style.display = 'none';
  document.getElementById('form-dias').style.display = 'block';
}

function registrarDia() {
  var val = parseInt(document.getElementById('piezas-dia').value);
  if (isNaN(val) || val < 0) {
    alert('Ingresa una cantidad válida.');
    return;
  }
  dias.push(val);
  diaNum++;
  document.getElementById('label-dia').innerText = 'Piezas producidas el Día ' + diaNum + ':';
  document.getElementById('piezas-dia').value = '';
}

function calcular() {
  var val = parseInt(document.getElementById('piezas-dia').value);
  if (!isNaN(val) && val >= 0) {
    dias.push(val);
  }

  if (dias.length === 0) {
    alert('Registra al menos un día.');
    return;
  }

  var totalPiezas = 0;
  var i = 0;
  while (i < dias.length) {
    totalPiezas += dias[i];
    i++;
  }

  var costoTotal = totalPiezas * costoUnitario;

  var rendimiento, rendClass;
  if (totalPiezas < 50) {
    rendimiento = 'Bajo rendimiento';
    rendClass   = 'rend-bajo';
  } else if (totalPiezas <= 100) {
    rendimiento = 'Rendimiento aceptable';
    rendClass   = 'rend-aceptable';
  } else {
    rendimiento = 'Rendimiento excelente';
    rendClass   = 'rend-excelente';
  }

  var nombreProducto = 'Componente ' + producto;
  var fmt = function(n) { return '$' + n.toLocaleString('es-CO'); };

  var filasDias = '';
  for (var d = 0; d < dias.length; d++) {
    filasDias += '<tr><td>Día ' + (d + 1) + '</td><td>' + dias[d] + ' piezas</td></tr>';
  }

  document.getElementById('form-dias').style.display = 'none';

  var divResultados = document.getElementById('resultados');
  divResultados.style.display = 'block';
  divResultados.innerHTML =
    '<h2>Resultados</h2>' +
    '<table>' +
      '<tr><th colspan="2">Producción por día</th></tr>' +
      filasDias +
      '<tr><th colspan="2">Resumen</th></tr>' +
      '<tr><td>Operario</td><td>' + operario + '</td></tr>' +
      '<tr><td>Producto</td><td>' + nombreProducto + '</td></tr>' +
      '<tr><td>Total de piezas</td><td>' + totalPiezas + '</td></tr>' +
      '<tr><td>Costo unitario</td><td>' + fmt(costoUnitario) + '</td></tr>' +
      '<tr><td>Costo total</td><td>' + fmt(costoTotal) + '</td></tr>' +
      '<tr><td>Rendimiento</td><td class="' + rendClass + '">' + rendimiento + '</td></tr>' +
    '</table>';
}