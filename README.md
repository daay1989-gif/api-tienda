# API Tienda

API REST para administrar productos de una tienda, desarrollada con **Node.js, Express y PostgreSQL**.

Proyecto personal orientado al desarrollo backend, aplicando arquitectura organizada, validaciones, manejo de errores, pruebas automatizadas y documentación interactiva.

## Tecnologías utilizadas

- Node.js
- Express
- PostgreSQL
- JavaScript (ES Modules)
- Swagger / OpenAPI
- Vitest
- Supertest
- Git

## Funcionalidades

- Crear, consultar, actualizar y eliminar productos (CRUD).
- Consultar productos por ID.
- Buscar productos por nombre.
- Filtrar por rango de precios.
- Filtrar por disponibilidad de stock.
- Ordenar resultados.
- Paginación.
- Validación de datos e identificadores.
- Manejo centralizado de errores.
- Documentación interactiva con Swagger.
- 41 pruebas automatizadas.

## Requisitos

- Node.js
- PostgreSQL
- npm

## Instalación

Clonar el repositorio:

```bash
git clone https://github.com/daay1989-gif/api-tienda.git
```

Ingresar a la carpeta:

```bash
cd api-tienda
```

Instalar las dependencias:

```bash
npm install
```

## Configuración

Crear un archivo `.env` en la raíz del proyecto, tomando como referencia `.env.example`.

Configurar las credenciales de PostgreSQL:

```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=api_tienda
DB_USER=tu_usuario
DB_PASSWORD=tu_contraseña
```

Reemplazar los valores de usuario y contraseña por las credenciales locales de PostgreSQL.

## Base de datos

Crear una base de datos llamada `api_tienda` en PostgreSQL.

Crear la tabla `productos` ejecutando:

```sql
CREATE TABLE productos (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    precio NUMERIC(12, 2) NOT NULL CHECK (precio > 0),
    stock INTEGER NOT NULL DEFAULT 0 CHECK (stock >= 0)
);
```

## Ejecutar el servidor

```bash
node server.js
```

Servidor local:

`http://localhost:3000`

## Documentación Swagger

Con el servidor iniciado, acceder a:

`http://localhost:3000/api-docs`

## Endpoints principales

| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/api/productos` | Listar productos |
| GET | `/api/productos/:id` | Consultar producto |
| POST | `/api/productos` | Crear producto |
| PUT | `/api/productos/:id` | Actualizar producto |
| DELETE | `/api/productos/:id` | Eliminar producto |

## Pruebas automatizadas

Ejecutar:

```bash
npm test
```

El proyecto cuenta con **41 pruebas automatizadas** utilizando Vitest y Supertest.

## Autor

Proyecto personal de desarrollo backend y construcción de API REST.
