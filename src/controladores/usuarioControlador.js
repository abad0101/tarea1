const Usuario = require('../modelos/usuarioModelo');

// obtener usuario
exports.obtenerUsuarios = (req, res) => {
    const lista = Usuario.obtenerTodos();
    res.status(200).json(lista);
};

// usuario por id
exports.obtenerUsuarioPorId = (req, res) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
        return res.status(400).json({ mensaje: 'El ID debe ser un número válido' });
    }

    const usuario = Usuario.buscarPorId(id);
    if (!usuario) {
        return res.status(404).json({ mensaje: 'Usuario no encontrado' });
    }
    res.status(200).json(usuario);
};

// nuevo usuario
exports.crearUsuario = (req, res) => {
    const { nombre } = req.body;
    if (!nombre) {
        return res.status(400).json({ mensaje: 'El nombre es obligatorio' });
    }
    const nuevo = Usuario.crear({ nombre });
    console.log(`Usuario creado: ${nuevo.nombre} (ID: ${nuevo.id})`);
    res.status(201).json(nuevo);
};

// actualizar usuario
exports.actualizarUsuario = (req, res) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
        return res.status(400).json({ mensaje: 'El ID debe ser un número válido' });
    }

    const actualizado = Usuario.actualizar(id, req.body);
    if (!actualizado) {
        return res.status(404).json({ mensaje: 'Usuario no encontrado' });
    }
    res.status(200).json(actualizado);
};

// borrar usuario
exports.eliminarUsuario = (req, res) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
        return res.status(400).json({ mensaje: 'El ID debe ser un número válido' });
    }

    const eliminado = Usuario.eliminar(id);
    if (!eliminado) {
        return res.status(404).json({ mensaje: 'Usuario no encontrado' });
    }
    console.log(` Usuario eliminado ID: ${id}`);
    res.status(200).json({ mensaje: 'Usuario eliminado con éxito', usuario: eliminado });
};