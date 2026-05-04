const express = require('express');
const router = express.Router();
const usuarioControlador = require('../controladores/usuarioControlador');

// rutas
router.get('/', usuarioControlador.obtenerUsuarios);
router.get('/:id', usuarioControlador.obtenerUsuarioPorId);
router.post('/', usuarioControlador.crearUsuario);
router.put('/:id', usuarioControlador.actualizarUsuario);
router.delete('/:id', usuarioControlador.eliminarUsuario);

module.exports = router;