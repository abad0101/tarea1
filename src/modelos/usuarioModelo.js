// Simulación de base de datos en memoria
let usuarios = [
    { id: 1, nombre: 'Alice' },
    { id: 2, nombre: 'Bob' }
];

const Usuario = {
    // traer usuarios
    obtenerTodos: () => usuarios,

    // por id
    buscarPorId: (id) => usuarios.find(u => u.id === id),

    // nuevo usuario
    crear: (datos) => {
        const nuevoUsuario = {
            id: usuarios.length > 0 ? usuarios[usuarios.length - 1].id + 1 : 1,
            nombre: datos.nombre
        };
        usuarios.push(nuevoUsuario);
        return nuevoUsuario;
    },

    // usuario existente
    actualizar: (id, datos) => {
        const indice = usuarios.findIndex(u => u.id === id);
        if (indice !== -1) {
            usuarios[indice] = { ...usuarios[indice], ...datos, id }; 
            return usuarios[indice];
        }
        return null;
    },

    // borrado usuario
    eliminar: (id) => {
        const indice = usuarios.findIndex(u => u.id === id);
        if (indice !== -1) return usuarios.splice(indice, 1)[0];
        return null;
    }
};

module.exports = Usuario;