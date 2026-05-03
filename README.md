# Registro basico de estudiantes con React

Aplicacion frontend hecha con `React`, `Vite` y `Ant Design` para practicar un CRUD de estudiantes. El proyecto esta separado en archivos pequenos para que sea facil explicar que hace cada parte.

## Que incluye

- Crear, editar, eliminar y listar estudiantes.
- Carga de 20 estudiantes demo de El Salvador.
- Filtros por texto, carrera y estado.
- Persistencia en `localStorage`.
- Borrador y filtros temporales en `sessionStorage`.
- Mapa con `Leaflet` y coordenadas de los estudiantes.
- Geolocalizacion del navegador para capturar una ubicacion.
- Metricas calculadas con un `Web Worker`.

## Requisitos antes de instalar

Cada computadora debe tener instalado:

- `Node.js` version `20.19.0` o superior. Tambien funciona con `Node.js 22.12.0` o superior.
- `npm`, que normalmente se instala junto con Node.js.
- `Git`, para clonar el repositorio.
- Un editor de codigo, por ejemplo `Visual Studio Code`.

Para revisar si ya tienes Node y npm instalados:

```bash
node -v
npm -v
```

Si el comando no aparece, instala Node.js desde:

[https://nodejs.org](https://nodejs.org)

## Como descargar el proyecto

Abre una terminal y ejecuta:

```bash
git clone https://github.com/ga22038/Crud_Estudiantes_React.git
cd Crud_Estudiantes_React
```

## Como instalar dependencias

Dentro de la carpeta del proyecto ejecuta:

```bash
npm install
```

Este comando descarga las librerias necesarias, por ejemplo `React`, `Vite`, `Ant Design` y `Leaflet`.

## Como correr el proyecto localmente

Despues de instalar, ejecuta:

```bash
npm run dev
```

La terminal mostrara una direccion parecida a esta:

```bash
http://localhost:5173/
```

Abre esa direccion en el navegador.

## Comandos utiles

```bash
npm run dev
```

Inicia el servidor local para desarrollo.

```bash
npm run build
```

Crea la version optimizada para produccion en la carpeta `dist`.

```bash
npm run preview
```

Permite revisar localmente la version generada por `npm run build`.

```bash
npm run lint
```

Revisa el codigo con ESLint para detectar errores o malas practicas.

## Estructura del proyecto

```text
src/
|-- App.jsx
|-- components/
|   |-- dashboard/
|   |-- feedback/
|   |-- filters/
|   |-- layout/
|   |-- map/
|   `-- students/
|-- constants/
|-- data/
|-- hooks/
|-- services/
|-- styles/
|-- utils/
`-- workers/
```

## Para que sirve cada carpeta

- `components/`: contiene las partes visuales de la aplicacion.
- `components/students/`: tabla, formulario y modal de estudiantes.
- `components/filters/`: buscador y filtros.
- `components/dashboard/`: tarjetas de resumen y estadisticas.
- `components/map/`: mapas con Leaflet.
- `hooks/`: logica reutilizable de React, como estudiantes, filtros y metricas.
- `services/`: funciones que se comunican con APIs del navegador o servicios externos.
- `data/`: datos demo de estudiantes.
- `constants/`: opciones fijas, como carreras, ciclos y estados.
- `utils/`: funciones auxiliares para validar, ordenar y normalizar datos.
- `workers/`: calculos que se ejecutan fuera del hilo principal.
- `styles/`: estilos globales de la aplicacion.

## Datos demo

Para cargar ejemplos:

1. Abre la app en el navegador.
2. Presiona `Cargar demo`.
3. Confirma la accion.

La demo agrega o actualiza 20 estudiantes con ubicaciones de El Salvador.

## Notas importantes

- No necesitas instalar una base de datos.
- Los datos se guardan en el navegador usando `localStorage`.
- Si cambias de navegador o computadora, los datos guardados no se comparten.
- El mapa necesita conexion a internet para cargar OpenStreetMap.
- La opcion `Usar GPS` necesita permiso de ubicacion del navegador.

## Si algo falla

Si `npm install` falla, revisa primero la version de Node:

```bash
node -v
```

Si usas una version menor a `20.19.0`, instala una version mas reciente de Node.js.

Si la pagina abre pero no ves datos, presiona `Cargar demo`.

Si quieres borrar los datos guardados, usa el boton `Limpiar` dentro de la aplicacion.
