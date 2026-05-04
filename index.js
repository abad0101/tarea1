const app = require('./src/aplicacion');

// mas facil manejar el puerto con la variable PUERTO
const PUERTO = 3000;

// metele fosforo al servidor
app.listen(PUERTO, () => {
    console.log(`Servidor ON en http://localhost:${PUERTO}`);
});