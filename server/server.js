const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 3000;

// Ruta absoluta a la raíz del proyecto
const ROOT_DIR = path.join(__dirname, '..');

// Servir archivos estáticos desde /public
app.use(express.static(path.join(ROOT_DIR, 'public')));

// Servir index.html
app.get('/', (req, res) => {
  res.sendFile(path.join(ROOT_DIR, 'index.html'));
});

// Servir partials dinámicamente
app.get('/partials/:name', (req, res) => {
  const fileName = req.params.name;
  const filePath = path.join(ROOT_DIR, 'partials', `${fileName}.html`);

  fs.readFile(filePath, 'utf8', (err, data) => {
    if (err) {
      res.status(404).send('Parcial no encontrado');
    } else {
      res.send(data);
    }
  });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
