# PuntoGamer RD

Proyecto final de Programación Web Full Stack.

PuntoGamer RD es una tienda en línea de accesorios gaming donde los clientes pueden consultar productos, agregarlos al carrito y realizar pedidos. También cuenta con un panel de administración para gestionar los productos y pedidos.

## Estudiante

- Nombre: Ángel Gabriel Moquete de la Rosa
- Matrícula: 2024-1771
- Docente: Luis Soto

## Tecnologías utilizadas

- HTML, CSS y JavaScript
- Node.js y Express
- MongoDB y Mongoose
- JWT
- bcryptjs
- localStorage

## Instalación

Entrar a la carpeta backend e instalar las dependencias:

```bash
cd backend
npm install
```

Crear un archivo `.env` utilizando como referencia el archivo `.env.example`.

Variables de entorno:

```env
MONGODB_URI=
PORT=3000
JWT_SECRET=
```

Colocar una conexión válida de MongoDB y una clave secreta para JWT.

Crear los datos de prueba:

```bash
npm run seed
```

Iniciar el servidor:

```bash
npm run dev
```

El backend estará disponible en http://localhost:3000.

Para ejecutar el frontend, abrir la carpeta frontend en Visual Studio Code y ejecutar index.html con la extensión Live Server.

## Usuarios de prueba

| Rol | Correo | Contraseña |
|---|---|---|
| Administrador | admin@puntogamer.com | admin123 |
| Cliente | cliente@puntogamer.com | cliente123 |

## Endpoints

| Método | Ruta | Acceso |
|---|---|---|
| POST | /auth/registro | Público |
| POST | /auth/login | Público |
| GET | /productos | Público |
| GET | /productos/:id | Público |
| POST | /productos | Admin |
| PUT | /productos/:id | Admin |
| DELETE | /productos/:id | Admin |
| POST | /pedidos | Cliente |
| GET | /pedidos/mis-pedidos | Cliente |
| GET | /pedidos | Admin |
| PUT | /pedidos/:id/estado | Admin |

## División del trabajo

El proyecto fue desarrollado de manera individual por mi Ángel Gabriel Moquete de la Rosa, quien realizó las siguientes partes:

- Autenticación y usuarios.
- Productos y catálogo.
- Carrito y pedidos.
- Panel de administración.
- Pruebas y documentación.
