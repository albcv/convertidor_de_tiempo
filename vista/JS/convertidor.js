
document.addEventListener('DOMContentLoaded', function(){


document.getElementById('convert').addEventListener('click', async () => {

  const value = Number(document.getElementById('value').value);
  let from = document.getElementById('from').value;
  let to = document.getElementById('to').value;

  if (!isFinite(value)) {
    alert('Introduce un número válido');
    return;
  }

  try {
    const respuesta = await fetch('/convertir', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ value, from, to })
    });

    const resultado = await respuesta.text();

    // Eliminar la s si el número es 1
    from = formatoUnidad(value, from);
    to = formatoUnidad(resultado, to);

    //Mostrar resultado de la conversión
    document.getElementById('result').textContent = `${value} ${from} = ${resultado} ${to}`;
  
  } catch (err) {
    alert('Error de conexión: ' + err.message);
  }
});


botón_ver_registros = document.getElementById('ver_registros');
botón_ver_registros.addEventListener('click', function(){

window.location.href='registros.html';

});



});




function formatoUnidad(valor, unidad){

if (valor==1){
  if(unidad=='meses'){
    return unidad.slice(0,-2);
  }

  else{
    return unidad.slice(0,-1);
  }
}

return unidad;

}




  