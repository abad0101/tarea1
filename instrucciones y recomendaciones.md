# Usuarios - TAREA1

Este proyecto es una API REST sencilla hecha con Node. js y Express, creada para manejar usuarios directamente en la memoria. Tiene una forma ordenada, con Controladores, Modelos y Rutas. 

## Estructura del Proyecto 

El código más importante está en la carpeta `src/`. Los archivos fuera de `src` son versiones antiguas y no se usan ahora. 

- `src/modelos/`: Datos importantes. 
- `src/controladores/`: Reglas del negocio y revisión de solicitudes. 
- `src/rutas/`: Lista de direcciones disponibles (endpoints). 
- `src/aplicacion. js`: Ajustes de Express y herramientas necesarias. 
- `index. js`: Archivo que empieza a funcionar el servidor. 

## Instalación y Ejecución 

1. Instalar dependencias: 

Abre una ventana en la carpeta principal y escribe esto: 

```bash 
npm install 
``` 

2. Iniciar el servidor: 

```bash 
npm start 
``` 

El servidor estará disponible en: `http://localhost:3000` 

## Cómo Probar?

Para revisar lo que pasa en la consola del navegador: 

1. Abre tu navegador en `http://localhost:3000` . 
2. Presiona `F12` y mira la sección llamada Console. 
3. Copia y pega estas órdenes para usar la API:

### 1. Listar Usuarios (GET)
```javascript
fetch('http://localhost:3000/api/usuarios')
  .then(res => res.json())
  .then(data => console.table(data));
```

### 2. Crear un Usuario (POST)
```javascript
fetch('http://localhost:3000/api/usuarios', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ nombre: 'Nuevo Usuario' })
})
  .then(res => res.json())
  .then(console.log);
```

### 3. Actualizar Usuario (PUT)
```javascript
fetch('http://localhost:3000/api/usuarios/1', {
  method: 'PUT',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ nombre: 'Nombre Actualizado' })
})
  .then(res => res.json())
  .then(console.log);
```

### 4. Eliminar Usuario (DELETE)
```javascript
fetch('http://localhost:3000/api/usuarios/1', { method: 'DELETE' })
  .then(res => res.json())
  .then(console.log);
```
