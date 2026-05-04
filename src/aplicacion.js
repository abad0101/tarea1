const express = require('express');
const usuarioRutas = require('./rutas/usuarioRutas');

const app = express();

// Middleware ya tu sabes para procesar el JSON en las peticiones
app.use(express.json());

// Middleware Logger para ver las peticiones en consola
app.use((req, res, next) => {
    console.log(`[${new Date().toLocaleString()}] ${req.method} a ${req.url}`);
    next();
});

// registrar las rutas mi dog
app.use('/api/usuarios', usuarioRutas);

// famoso 404
app.use((req, res) => {
    res.status(404).json({ mensaje: 'La ruta solicitada no existe' });
});

module.exports = app;