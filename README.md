# ⏱️ Convertidor de unidades de tiempo

Aplicación web full-stack (Node.js + Express) que permite convertir entre **segundos, minutos, horas, días, meses y años**, guarda un historial de todas las conversiones realizadas y ofrece una interfaz para gestionar dichos registros.

## ✨ Características

- Conversión precisa entre 6 unidades de tiempo (segundos, minutos, horas, días, meses, años).
- Cálculo basado en segundos (mes promedio de 30.436875 días, año promedio de 365.2425 días).
- Persistencia de conversiones en un archivo `conversiones.json`.
- API REST con endpoints para:
  - Realizar una conversión (POST `/convertir`)
  - Obtener todo el historial (GET `/getRegistros`)
  - Eliminar un registro específico (DELETE `/registros/:id`)
  - Vaciar todo el historial (DELETE `/registros`)
- Interfaz web amigable y responsive (CSS propio).
- Visualización del historial en una tabla HTML.
- Eliminación de registros individuales o del historial completo desde la web.

## 🛠️ Tecnologías utilizadas

| Capa        | Tecnología                        |
|-------------|-----------------------------------|
| Backend     | Node.js + Express                 |
| Frontend    | HTML5, CSS3, JavaScript (Vanilla) |
| Persistencia | Sistema de archivos (JSON)        |


## 📁 Estructura del proyecto

```
convertidor-de-tiempo/
├── server.js # Servidor Express (API, lógica de conversión)
├── package.json # Dependencias y scripts
├── conversiones.json # Archivo generado con el historial de conversiones
├── vista/ # Carpeta de archivos estáticos
│ ├── index.html # Página principal (convertidor)
│ ├── registros.html # Página de historial
│ ├── estilos.css # Estilos comunes
│ └── JS/
│ ├── convertidor.js # Lógica del convertidor (llamadas a la API)
│ └── registros.js # Lógica de la tabla de registros
└── README.md

```

## 🚀 Instalación y ejecución

1. **Instalar dependencias**
   ```bash
   npm install 


2. **Iniciar el servidor**
   ```bash
   node server.js 

3. **Abrir la aplicación**
   ```bash
   http://localhost:4000 en el navegador  ```


## 📖 Uso de la interfaz web

**Convertidor (index.html)**

<img src="img\convertidor_de_tiempo.png" alt="Vista principal de la aplicación convertidor de tiempo">

1. Ingresa un valor numérico.

2. Selecciona la unidad de origen ("De").

3. Selecciona la unidad de destino ("A").

4. Haz clic en Convertir.

5. Verás el resultado debajo del botón.

6. Cada conversión exitosa se guarda automáticamente en el historial.



**Historial (registros.html)**

<img src="img\registros.png" alt="Vista principal de la aplicación convertidor de tiempo">

1. Accede desde el botón "Ver registros" en la página principal.

2. Muestra una tabla con: id, valor original, unidad origen, resultado, unidad destino, fecha/hora.

3. Botón "Eliminar fila" – permite borrar un registro específico.

4. Botón "Eliminar historial" – borra todos los registros.

5. Botón "Volver atrás" – regresa al convertidor.




## 🔌 API REST (endpoints)

| Método   | Ruta              | Descripción                                               |                        |
|----------|-------------------|-----------------------------------------------------------|------------------------------------------------------|
| POST     | `/convertir`      | Realiza una conversión y guarda el registro.              | 
| GET      | `/getRegistros`   | Devuelve el array completo de conversiones guardadas.     | 
| DELETE   | `/registros/:id`  | Elimina el registro con el `id` especificado.             | 
| DELETE   | `/registros`      | Vacía todo el historial (elimina todos los registros).    | 



