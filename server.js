const express = require('express');
const path = require('path');
const app = express();

const PORT = 3000; // <--- Deja solo esta línea

app.use(express.static(path.join(__dirname, 'public')));

// ... el resto de tu código ...

app.listen(PORT, () => {
    console.log("Servidor corriendo en http://localhost:" + PORT);
});