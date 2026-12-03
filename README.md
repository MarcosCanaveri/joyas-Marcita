# 💍 API Backend - Tienda de Bijouterie

API RESTful desarrollada con Node.js y Express para gestionar el catálogo de productos de una tienda de bijouterie, utilizando Cloud Firestore como base de datos y autenticación basada en JSON Web Tokens (JWT).

## 🚀 Características principales
* **Catálogo público:** Consulta de todos los productos disponibles y búsqueda individual por ID.
* **Administración protegida:** Creación y eliminación de artículos de bijouterie restringida mediante validación de token JWT.
* **Autenticación JWT:** Endpoint de inicio de sesión que valida credenciales y emite un token de acceso.
* **Base de datos en la nube:** Persistencia y gestión de datos con Firebase Cloud Firestore.
* **Arquitectura en capas:** Separación clara de responsabilidades en rutas, controladores, servicios, modelos, middlewares y utilidades utilizando ES Modules (`import`/`export`).

## 🛠️ Tecnologías utilizadas
* **Entorno de ejecución:** Node.js
* **Lenguaje:** JavaScript (ES Modules)
* **Framework web:** Express
* **Base de datos:** Firebase / Cloud Firestore
* **Autenticación:** JSON Web Tokens (`jsonwebtoken`)

## 📋 Requisitos previos
Antes de comenzar, asegurate de tener:
* [Node.js](https://nodejs.org) (v18 o superior recomendado)
* Un proyecto creado en [Firebase Console](https://google.com) con **Cloud Firestore** habilitado.

## 🔧 Instalación y configuración

1. **Cloná el repositorio:**
   ```bash
   git clone https://github.com
   ```

2. **Ingresá al directorio del proyecto:**
   ```bash
   cd nombre-de-tu-repo
   ```

3. **Instalá las dependencias:**
   ```bash
   npm install
   ```

4. **Configurá las variables de entorno:**
   Creá un archivo `.env` en la raíz del proyecto con las credenciales de tu proyecto de Firebase y tu clave secreta para JWT:
   ```env
   PORT=3000
   JWT_SECRET=tu_clave_secreta_para_firmar_tokens

   # Configuración de Firebase
   FIREBASE_API_KEY=tu_api_key
   FIREBASE_AUTH_DOMAIN=://firebaseapp.com
   FIREBASE_PROJECT_ID=tu-project-id
   FIREBASE_STORAGE_BUCKET=://appspot.com
   FIREBASE_MESSAGING_SENDER_ID=tu_sender_id
   FIREBASE_APP_ID=tu_app_id
   ```
   *(Ajustá los nombres de las variables de Firebase según cómo los hayas definido en tu archivo de configuración).*

## 💻 Ejecución

Para levantar el servidor en desarrollo:
```bash
npm run dev
```

Para iniciar en producción:
```bash
npm start
```

## 📌 Endpoints de la API

### Autenticación

| Método | Ruta | Descripción | Autenticación |
| :--- | :--- | :--- | :--- |
| `POST` | `/login` | Valida las credenciales y devuelve un token JWT | No requerida |



#### Ejemplo de Body para `POST /login`
```json
{
  "email": "admin@gmail.com",
  "password": 123456
}
```
**Respuesta exitosa (`200 OK`):**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### Productos

| Método | Ruta | Descripción | Autenticación |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/products` | Obtiene el listado completo de productos | No requerida |
| `GET` | `/api/products/:id` | Obtiene el detalle de un producto específico por su ID | No requerida |
| `POST` | `/api/products/create` | Crea un nuevo producto en Firestore | Requerida (JWT) |
| `DELETE` | `/api/products/:id` | Elimina un producto existente por su ID | Requerida (JWT) |

> **Uso del Token en rutas protegidas:** Para realizar peticiones `POST` o `DELETE`, incluí el token obtenido en el login dentro de los headers de la solicitud:
> `Authorization: Bearer <tu_token_jwt>`

#### Ejemplo de Body para `POST /api/products/create`
```json
{
  "name": "Collar de acero quirúrgico",
  "category": "Collares",
  "price": 8500
}
```

## 📁 Estructura del proyecto
```text
├── controllers/
│   ├── auth.controller.js        # Manejo de peticiones HTTP para autenticación
│   └── products.controllers.js   # Manejo de peticiones HTTP para productos
├── middlewares/
│   └── authentication.js         # Middleware de verificación de token JWT
├── models/
│   └── products.model.js         # Acceso directo a la colección de Firestore
├── routes/
│   ├── auth.routes.js            # Endpoints de autenticación
│   └── products.routes.js        # Endpoints de productos
├── services/
│   └── products.service.js       # Lógica de negocio de productos
├── utils/
│   └── token-generator.js        # Utilidad para firmar tokens JWT
├── .env                          # Variables de entorno (ignorado en Git)
├── .gitignore
├── index.js                      # Punto de entrada del servidor
└── package.json

