# Práctica 8 — API con JWT aplicando MVC

API de productos hecha con Node.js, Express y MongoDB (Mongoose), organizada en
modelos, controladores, rutas y middlewares. Incluye registro y login de usuarios
con contraseñas encriptadas y autenticación por token JWT.

**Ivan A. Minllete Diroche — Matrícula 20242686**

## Requisitos

- Node.js 18 o superior
- Una base de datos en MongoDB Atlas (o MongoDB local)

## Instalación

1. Clonar el repositorio:

   ```bash
   git clone https://github.com/IAMD1995/Pr-ctica-8---API-con-JWT-aplicando-MVC.git
   cd Pr-ctica-8---API-con-JWT-aplicando-MVC
   ```

2. Instalar las dependencias:

   ```bash
   npm install
   ```

3. Crear el archivo `.env` a partir del ejemplo y completar los valores:

   ```bash
   cp .env.example .env
   ```

4. Levantar el servidor:

   ```bash
   npm start
   ```

   Debe aparecer en la consola `Conectado a MongoDB` y
   `Servidor corriendo en http://localhost:3000`.

## Variables del `.env`

| Variable      | Descripción                                                        |
| ------------- | ------------------------------------------------------------------ |
| `MONGODB_URI` | Cadena de conexión de MongoDB (Atlas o local).                     |
| `PORT`        | Puerto del servidor. Si no se define, se usa `3000`.               |
| `JWT_SECRET`  | Texto secreto con el que se firman los tokens. No compartirlo.     |

El archivo `.env` no se sube al repositorio; cada quien debe crear el suyo.

## Endpoints

| Método | Ruta              | Descripción                        | ¿Pide token? |
| ------ | ----------------- | ---------------------------------- | ------------ |
| POST   | `/auth/registro`  | Registrar un usuario               | No           |
| POST   | `/auth/login`     | Iniciar sesión y obtener el token  | No           |
| GET    | `/productos`      | Listar todos los productos         | No           |
| GET    | `/productos/:id`  | Obtener un producto por su id      | No           |
| POST   | `/productos`      | Crear un producto                  | Sí           |
| PUT    | `/productos/:id`  | Actualizar un producto             | Sí           |
| DELETE | `/productos/:id`  | Eliminar un producto               | Sí           |

Las rutas protegidas necesitan el encabezado:

```
Authorization: Bearer <token>
```

El token se obtiene en `POST /auth/login` y dura 1 hora.

## Ejemplo rápido

```bash
# Registro
curl -X POST http://localhost:3000/auth/registro \
  -H "Content-Type: application/json" \
  -d '{"nombre":"Ivan","email":"ivan@itla.edu.do","password":"123456"}'

# Login (devuelve el token)
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"ivan@itla.edu.do","password":"123456"}'

# Crear un producto usando el token
curl -X POST http://localhost:3000/productos \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer TU_TOKEN" \
  -d '{"nombre":"Teclado","precio":2500,"descripcion":"Teclado RGB","stock":10}'
```

## Probar con Postman

La colección con las 10 pruebas de la práctica está en
`postman/Practica-8.postman_collection.json`.

1. Abrir Postman y hacer clic en el botón **Import**, arriba a la izquierda del
   panel de colecciones.
2. Elegir la pestaña **File** (o arrastrar el archivo a la ventana) y seleccionar
   `postman/Practica-8.postman_collection.json` del proyecto.
3. Presionar **Import**.
4. Abrir la colección *Práctica 8 — API con JWT (MVC)*. Ya trae las variables
   `baseUrl`, `token` y `productoId`; solo revisa que `baseUrl` sea
   `http://localhost:3000`.
5. Ejecutar las peticiones en orden (01, 02, 03...). La prueba 04 guarda el token
   solo y la 08 guarda el id del producto, así que no hay que copiar nada a mano.
   También se puede correr toda la colección con **Run collection** y ver los
   tests en verde.

## Estructura del proyecto

```
app.js
models/
  Producto.js
  Usuario.js
controllers/
  productoController.js
  authController.js
routes/
  productoRoutes.js
  authRoutes.js
middlewares/
  auth.js
```
