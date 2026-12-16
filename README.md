# API Tienda

API REST para administrar productos de una tienda, desarrollada con Node.js, Express y PostgreSQL.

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

- Crear productos.
- Consultar todos los productos.
- Consultar productos por ID.
- Actualizar productos.
- Eliminar productos.
- Buscar productos por nombre.
- Filtrar por rango de precios.
- Filtrar por disponibilidad de stock.
- Ordenar resultados.
- Paginación.
- Validación de datos e identificadores.
- Manejo centralizado de errores.
- Documentación interactiva con Swagger.
- Pruebas automatizadas.

## Requisitos

- Node.js
- PostgreSQL
- npm

## Instalación

Clonar el repositorio:

```bash
git clone URL_DEL_REPOSITORIO
```

Ingresar a la carpeta:

```bash
cd api-tienda
```

Instalar dependencias:

```bash
npm install
```

Crear un archivo `.env` en la raíz del proyecto, utilizando `.env.example` como referencia.

Configurar las credenciales de PostgreSQL.

## Base de datos

Crear una base de datos llamada `api_tienda`.

La tabla utilizada por el proyecto es `productos`.

## Ejecutar el servidor

```bash
node server.js
```

Servidor local:

`http://localhost:3000`

## Documentación Swagger

Una vez iniciado el servidor, acceder a:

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

El proyecto cuenta con 41 pruebas automatizadas utilizando Vitest y Supertest.

## Autor

Proyecto personal de desarrollo para demostrar conocimientos en desarrollo backend y construcción de API REST.