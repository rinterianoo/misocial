# Ejemplos de Peticiones para Probar la API

## IMPORTANTE: 
1. Asegúrate de tener MongoDB ejecutándose
2. Inicia el servidor con: `npm start` o `node app.js`
3. La API estará en: http://localhost:3900

## 1. REGISTRO DE USUARIO
POST http://localhost:3900/api/user/register
Content-Type: application/json

{
    "name": "María",
    "surname": "González",
    "nick": "mariag",
    "email": "maria@email.com",
    "password": "123456",
    "bio": "Estudiante de Ingeniería"
}

## 2. LOGIN
POST http://localhost:3900/api/user/login
Content-Type: application/json

{
    "email": "maria@email.com",
    "password": "123456"
}

## 3. VER PERFIL (requiere token)
GET http://localhost:3900/api/user/profile/USER_ID_AQUI
Authorization: TU_TOKEN_AQUI

## 4. LISTAR USUARIOS (requiere token)
GET http://localhost:3900/api/user/list
Authorization: TU_TOKEN_AQUI

## 5. CREAR PUBLICACIÓN (requiere token)
POST http://localhost:3900/api/publication/save
Authorization: TU_TOKEN_AQUI
Content-Type: application/json

{
    "text": "Mi primera publicación en la red social! 🎉"
}

## 6. VER FEED DE PUBLICACIONES (requiere token)
GET http://localhost:3900/api/publication/feed
Authorization: TU_TOKEN_AQUI

## 7. SEGUIR A UN USUARIO (requiere token)
POST http://localhost:3900/api/follow/save
Authorization: TU_TOKEN_AQUI
Content-Type: application/json

{
    "followed": "USER_ID_A_SEGUIR"
}

## 8. VER MIS SEGUIDORES (requiere token)
GET http://localhost:3900/api/follow/followers
Authorization: TU_TOKEN_AQUI

## 9. SUBIR IMAGEN DE PERFIL (requiere token)
POST http://localhost:3900/api/user/upload
Authorization: TU_TOKEN_AQUI
Content-Type: multipart/form-data

file0: [SELECCIONAR ARCHIVO DE IMAGEN]

## 10. RUTA DE PRUEBA
GET http://localhost:3900/ruta-de-prueba

---

## PASOS PARA PROBAR:

1. Haz una petición de REGISTRO para crear un usuario
2. Haz LOGIN con el mismo usuario para obtener el token
3. Copia el token de la respuesta del login
4. Úsalo en el header "Authorization" para las peticiones protegidas
5. Crea algunas publicaciones
6. Registra más usuarios y haz que se sigan entre ellos
7. Prueba el feed para ver las publicaciones de usuarios seguidos

## NOTAS:
- Reemplaza USER_ID_AQUI con el ID real del usuario (se obtiene del login)
- Reemplaza TU_TOKEN_AQUI con el token real obtenido del login
- Para las peticiones con archivos, usa un cliente como Postman
- Los archivos de imagen deben ser: png, jpg, jpeg o gif