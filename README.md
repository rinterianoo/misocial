# Red Social Básica - Proyecto Universitario

## Descripción
Red social básica desarrollada con Node.js, Express y MongoDB para proyecto universitario. Incluye registro/login de usuarios, sistema de seguimiento, publicaciones y subida de imágenes.

## Características
- ✅ Registro y autenticación de usuarios
- ✅ Sistema de seguimiento (followers/following)
- ✅ Publicaciones de texto e imágenes
- ✅ Feed de publicaciones
- ✅ Subida de archivos (avatars y fotos de publicaciones)
- ✅ API REST completa
- ✅ Autenticación JWT
- ✅ Paginación de resultados

## Tecnologías Utilizadas
- **Backend**: Node.js + Express
- **Base de Datos**: MongoDB + Mongoose
- **Autenticación**: JWT (JSON Web Tokens)
- **Subida de Archivos**: Multer
- **Encriptación**: bcrypt

## Instalación

1. **Clonar el repositorio o descargar archivos**

2. **Instalar dependencias**
```bash
npm install
```

3. **Instalar y configurar MongoDB**
   - Instalar MongoDB Community Server
   - Iniciar el servicio MongoDB
   - La aplicación se conectará automáticamente a `mongodb://localhost:27017/red_social_db`

4. **Ejecutar la aplicación**
```bash
# Modo desarrollo
npm run dev

# Modo producción
npm start
```

5. **La API estará disponible en**: `http://localhost:3900`

## Estructura del Proyecto
```
red-social/
├── controllers/          # Lógica de controladores
├── models/              # Modelos de datos (Mongoose)
├── routes/              # Definición de rutas
├── services/            # Servicios auxiliares (JWT, follows)
├── middlewares/         # Middleware de autenticación
├── database/            # Configuración de BD
├── uploads/             # Archivos subidos
│   ├── avatars/         # Imágenes de perfil
│   └── publications/    # Imágenes de publicaciones
├── app.js              # Archivo principal
└── package.json        # Dependencias del proyecto
```

## Endpoints de la API

### Usuarios
- `POST /api/user/register` - Registrar usuario
- `POST /api/user/login` - Login usuario
- `GET /api/user/profile/:id` - Ver perfil de usuario
- `GET /api/user/list/:page?` - Listar usuarios
- `PUT /api/user/update` - Actualizar perfil
- `POST /api/user/upload` - Subir avatar
- `GET /api/user/avatar/:file` - Ver avatar

### Seguimiento
- `POST /api/follow/save` - Seguir usuario
- `DELETE /api/follow/unfollow/:id` - Dejar de seguir
- `GET /api/follow/following/:id?/:page?` - Usuarios que sigo
- `GET /api/follow/followers/:id?/:page?` - Mis seguidores

### Publicaciones
- `POST /api/publication/save` - Crear publicación
- `GET /api/publication/detail/:id` - Ver publicación
- `DELETE /api/publication/remove/:id` - Eliminar publicación
- `GET /api/publication/user/:id/:page?` - Publicaciones de usuario
- `POST /api/publication/upload/:id` - Subir imagen a publicación
- `GET /api/publication/media/:file` - Ver imagen
- `GET /api/publication/feed/:page?` - Feed de publicaciones

## Uso Básico

### 1. Registrar Usuario
```bash
POST http://localhost:3900/api/user/register
Content-Type: application/json

{
    "name": "Juan",
    "surname": "Pérez",
    "nick": "juanperez",
    "email": "juan@email.com",
    "password": "123456",
    "bio": "Estudiante de UMG"
}
```

### 2. Login
```bash
POST http://localhost:3900/api/user/login
Content-Type: application/json

{
    "email": "juan@email.com",
    "password": "123456"
}
```

### 3. Usar Token en Headers
Para endpoints protegidos, agregar el token en headers:
```
Authorization: tu_token_jwt_aqui
```

## Notas Importantes
- Asegúrate de tener MongoDB ejecutándose
- Los archivos se guardan en la carpeta `/uploads`
- Extensiones permitidas para imágenes: png, jpg, jpeg, gif
- La paginación por defecto es de 5 elementos por página
- Todos los endpoints (excepto register, login y archivos públicos) requieren autenticación

## Autor
Estudiante - Universidad Mariano Gálvez
Desarrollo Web 1