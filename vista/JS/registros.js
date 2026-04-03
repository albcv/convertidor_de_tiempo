document.addEventListener('DOMContentLoaded', function(){

cargarRegistros();
seleccionarFila();


document.getElementById('vaciar').addEventListener('click', function(){

vaciarRegistros();

});


document.getElementById('eliminar_fila').addEventListener('click', function(){

  eliminarRegistro();

  });

});



async function cargarRegistros() {
  try {
    const resp = await fetch('/getRegistros');
    
    if (!resp.ok) throw new Error('Error al obtener historial');
    const data = await resp.json(); // array de registros
    cargarTabla(data);
  } catch (err) {
    console.error(err);
    cargarTabla([]); // limpia la tabla en caso de error
  }
}


function cargarTabla(records) {
  const tbody = document.querySelector('#tabla_conversiones tbody');
  if (!tbody) return;
  if (!records || records.length === 0) {
    tbody.innerHTML = '<tr><td colspan="6" style="text-align:center">No hay registros</td></tr>';
    return;
  }

  tbody.innerHTML = records.map((r) => {

    const id = r.id ?? '';
    const inVal = r.input?.value ?? '';
    const inUnit = r.input?.unit ?? '';
    const outVal = r.output?.value ?? '';
    const outUnit = r.output?.unit ?? '';
    const time = r.time ?? '';
    return `<tr>
      <td>${id}</td>
      <td>${inVal}</td>
      <td>${inUnit}</td>
      <td>${outVal}</td>
      <td>${outUnit}</td>
      <td>${time}</td>
    </tr>`;
  }).join('');
}



async function eliminarRegistro() {

  try {

  const fila = document.querySelector('#tabla_conversiones tbody tr.selected');
  if (!fila) {
    alert("Seleccione una fila primero");
    return;
  }

  const id = fila.cells[0].textContent;
  const resp = await fetch(`/registros/${id}`, {
      method: 'DELETE',
    });

    const data = await resp.json();
    if (resp.ok) {
      console.log(data.message); // Mostrar mensaje de éxito
      cargarRegistros(); // Recargar la tabla con los datos actualizados
    } else {
      console.error(data.error); // Mostrar error si no es exitoso
    }
  } catch (err) {
    console.error('Error al eliminar registro:', err);
  }
}



async function vaciarRegistros() {
  try {
    const resp = await fetch('/registros', {
      method: 'DELETE',
    });

    const data = await resp.json();
    if (resp.ok) {
      console.log(data.message); // Mostrar mensaje de éxito
      cargarRegistros(); // Recargar la tabla con los datos actualizados
    } else {
      console.error(data.error); // Mostrar error si no es exitoso
    }
  } catch (err) {
    console.error('Error al vaciar registros:', err);
  }
}


//Seleccionar fila

function seleccionarFila() {

  const tbody = document.querySelector('#tabla_conversiones tbody');
  tbody.addEventListener('click', (e) => {
    const tr = e.target.closest('tr');

    if (!tr) return;              // no hizo click en una fila
    
  // desmarcar anterior
  const prev = document.querySelector('#tabla_conversiones tbody tr.selected');
  if (prev) prev.classList.remove('selected');

  // marcar la nueva fila
  tr.classList.add('selected');
  selectedId = tr.dataset.id;

  });


}