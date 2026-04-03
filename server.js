const express = require('express');
const fs = require('fs').promises;
const path = require('path');

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, 'vista')));

const FILE = path.join(__dirname, 'conversiones.json');

const SECONDS_PER = {

  segundos: 1,
  minutos: 60,
  horas: 60 * 60,
  días: 24 * 60 * 60,
  // mes promedio y año promedio (365.2425 días por año)
  meses: 2629746,    // 30.436875 * 86400
  años: 31556952     // 365.2425 * 86400
};

function convertir(value, from, to) {
  if (!(from in SECONDS_PER) || !(to in SECONDS_PER)) {
    throw new Error('Unidad desconocida. Usa segundos, minutos, horas, días, meses, años');
  }
  return value * (SECONDS_PER[from] / SECONDS_PER[to]);
}


function fechaConversión(d = new Date()) {

  const pad = n => String(n).padStart(2, '0');
  return `${pad(d.getDate())}-${pad(d.getMonth() + 1)}-${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
}



async function agregarConversión(conversión) {
  let arr = [];
  try {
    const txt = await fs.readFile(FILE, 'utf8');
    arr = JSON.parse(txt || '[]');
    if (!Array.isArray(arr)) arr = [];
  } catch (e) {
    arr = [];
  }

  // Calcular id autoincremental único
  let nextId = 1;
  if (arr.length > 0) {
    const ids = arr
      .map(r => Number(r.id))
      .filter(n => Number.isFinite(n) && n > 0);
    if (ids.length > 0) nextId = Math.max(...ids) + 1;
  }
  conversión.id = nextId;

  arr.push(conversión);
  await fs.writeFile(FILE, JSON.stringify(arr, null, 2), 'utf8');

}


// Eliminar un registro por ID
app.delete('/registros/:id', async (req, res) => {
  const { id } = req.params; // Obtener el id desde la URL

  try {
    const txt = await fs.readFile(FILE, 'utf8');
    let arr = JSON.parse(txt || '[]');
    arr = arr.filter(record => record.id !== Number(id)); // Filtra el registro con el id a eliminar

    await fs.writeFile(FILE, JSON.stringify(arr, null, 2), 'utf8');
    res.status(200).json({ message: `Registro con ID ${id} eliminado.` });
  } catch (err) {
    console.error('Error al eliminar el registro:', err);
    res.status(500).json({ error: 'Hubo un problema al eliminar el registro' });
  }
});



// Vaciar todos los registros
app.delete('/registros', async (req, res) => {
  try {
    await fs.writeFile(FILE, JSON.stringify([], null, 2), 'utf8'); // Escribe un array vacío
    res.status(200).json({ message: 'Todos los registros han sido eliminados.' });
  } catch (err) {
    console.error('Error al vaciar los registros:', err);
    res.status(500).json({ error: 'Hubo un problema al vaciar los registros' });
  }
});



app.post('/convertir', async (req, res) => {
  try {
    const { value, from, to } = req.body;
    if (typeof value !== 'number' || !isFinite(value)) {
      return res.status(400).json({ error: 'El valor debe ser un número' });
    }
    
    let resultado = convertir(value, from, to);
    resultado = Number(resultado.toPrecision(12));

    const conversión = {

      input: { value, unit: from },
      output: { value: resultado, unit: to },
      secondsPerUnit: {
        from: SECONDS_PER[from],
        to: SECONDS_PER[to]
      },
      time: fechaConversión()
    };

    await agregarConversión(conversión);

    return res.send(resultado);


  } catch (err) {
    return res.status(400).json({ error: err.message });
  }

});



// GET /history -> devuelve el array guardado en conversiones.json
app.get('/getRegistros', async (req, res) => {
  try {
    const txt = await fs.readFile(FILE, 'utf8');
  
    const arr = txt ? JSON.parse(txt) : [];
    return res.json(Array.isArray(arr) ? arr : []);
  } catch (err) {
    // Si no existe o hay error, devolver array vacío
    return res.json([]);
  }
});



// Iniciar servidor
const PORT = 4000;
app.listen(PORT, () => {
  console.log(`Servidor en http://localhost:${PORT}`);
});



