# 📋 ENDPOINTS PARA POSTMAN - RED SOCIAL BÁSICA

## 🔧 Configuración Base
- **URL Base**: `http://localhost:3900/api`
- **Puerto**: 3900

## 👤 ENDPOINTS DE USUARIOS

### 1. Registrar Usuario
- **Método**: POST
- **URL**: `http://localhost:3900/api/user/register`
- **Headers**: 
  ```
  Content-Type: application/json
  ```
- **Body (JSON)**:
  ```json
  {
    "name": "Juan Perez",
    "nick": "juanp",
    "email": "juan@gmail.com",
    "password": "123456"
  }
  ```

### 2. Login
- **Método**: POST
- **URL**: `http://localhost:3900/api/user/login`
- **Headers**: 
  ```
  Content-Type: application/json
  ```
- **Body (JSON)**:
  ```json
  {
    "email": "juan@gmail.com",
    "password": "123456"
  }
  ```

### 3. Ver Perfil (Mi Perfil)
- **Método**: GET
- **URL**: `http://localhost:3900/api/user/profile`
- **Headers**: 
  ```
  Authorization: TOKEN_QUE_RECIBES_EN_LOGIN
  ```

### 4. Ver Perfil de Otro Usuario
- **Método**: GET
- **URL**: `http://localhost:3900/api/user/profile/USER_ID`
- **Headers**: 
  ```
  Authorization: TOKEN_QUE_RECIBES_EN_LOGIN
  ```

### 5. Actualizar Mi Perfil
- **Método**: PUT
- **URL**: `http://localhost:3900/api/user/update`
- **Headers**: 
  ```
  Content-Type: application/json
  Authorization: TOKEN_QUE_RECIBES_EN_LOGIN
  ```
- **Body (JSON)**:
  ```json
  {
    "name": "Juan Carlos Perez",
    "bio": "Estudiante UMG"
  }
  ```

### 6. Listar Usuarios
- **Método**: GET
- **URL**: `http://localhost:3900/api/user/list/1`
- **Headers**: 
  ```
  Authorization: TOKEN_QUE_RECIBES_EN_LOGIN
  ```

### 7. Buscar Usuarios
- **Método**: GET
- **URL**: `http://localhost:3900/api/user/list/1?search=juan`
- **Headers**: 
  ```
  Authorization: TOKEN_QUE_RECIBES_EN_LOGIN
  ```

## 📝 ENDPOINTS DE PUBLICACIONES

### 8. Crear Publicación
- **Método**: POST
- **URL**: `http://localhost:3900/api/publication/save`
- **Headers**: 
  ```
  Content-Type: application/json
  Authorization: TOKEN_QUE_RECIBES_EN_LOGIN
  ```
- **Body (JSON)**:
  ```json
  {
    "text": "Mi primera publicación en la red social!"
  }
  ```

### 9. Ver Mis Publicaciones (NUEVO)
- **Método**: GET
- **URL**: `http://localhost:3900/api/publication/user/MY_USER_ID/1`
- **Headers**: 
  ```
  Authorization: TOKEN_QUE_RECIBES_EN_LOGIN
  ```
- **Nota**: Necesitas obtener tu USER_ID del endpoint de perfil primero

### 10. Ver Publicaciones de Otro Usuario
- **Método**: GET
- **URL**: `http://localhost:3900/api/publication/user/OTHER_USER_ID/1`
- **Headers**: 
  ```
  Authorization: TOKEN_QUE_RECIBES_EN_LOGIN
  ```

### 11. Listar Todas las Publicaciones
- **Método**: GET
- **URL**: `http://localhost:3900/api/publication/list/1`
- **Headers**: 
  ```
  Authorization: TOKEN_QUE_RECIBES_EN_LOGIN
  ```

### 12. Ver Una Publicación Específica
- **Método**: GET
- **URL**: `http://localhost:3900/api/publication/detail/PUBLICATION_ID`
- **Headers**: 
  ```
  Authorization: TOKEN_QUE_RECIBES_EN_LOGIN
  ```

### 13. Eliminar Publicación (NUEVO)
- **Método**: DELETE
- **URL**: `http://localhost:3900/api/publication/remove/PUBLICATION_ID`
- **Headers**: 
  ```
  Authorization: TOKEN_QUE_RECIBES_EN_LOGIN
  ```
- **Nota**: Solo puedes eliminar TUS PROPIAS publicaciones

## 👥 ENDPOINTS DE FOLLOWS (SEGUIR/DEJAR DE SEGUIR)

### 14. Seguir Usuario
- **Método**: POST
- **URL**: `http://localhost:3900/api/follow/save`
- **Headers**: 
  ```
  Content-Type: application/json
  Authorization: TOKEN_QUE_RECIBES_EN_LOGIN
  ```
- **Body (JSON)**:
  ```json
  {
    "followed": "USER_ID_A_SEGUIR"
  }
  ```

### 15. Dejar de Seguir Usuario
- **Método**: DELETE
- **URL**: `http://localhost:3900/api/follow/unfollow/USER_ID_A_DEJAR_DE_SEGUIR`
- **Headers**: 
  ```
  Authorization: TOKEN_QUE_RECIBES_EN_LOGIN
  ```

### 16. Ver Quién Sigo
- **Método**: GET
- **URL**: `http://localhost:3900/api/follow/following/MY_USER_ID/1`
- **Headers**: 
  ```
  Authorization: TOKEN_QUE_RECIBES_EN_LOGIN
  ```

### 17. Ver Mis Seguidores
- **Método**: GET
- **URL**: `http://localhost:3900/api/follow/followers/MY_USER_ID/1`
- **Headers**: 
  ```
  Authorization: TOKEN_QUE_RECIBES_EN_LOGIN
  ```

## 🔍 ENDPOINTS PARA PROBAR

### Endpoint de Prueba
- **Método**: GET
- **URL**: `http://localhost:3900/ruta-de-prueba`
- **Sin Headers**

## 🚀 PASOS PARA PROBAR EN POSTMAN

### 1️⃣ Primero: Registrarse
```
POST http://localhost:3900/api/user/register
Body: { "name": "Test User", "nick": "testuser", "email": "test@gmail.com", "password": "123456" }
```

### 2️⃣ Segundo: Hacer Login
```
POST http://localhost:3900/api/user/login
Body: { "email": "test@gmail.com", "password": "123456" }
```
**¡IMPORTANTE!** Copia el `token` que te devuelve el login.

### 3️⃣ Tercero: Usar el Token
En todos los endpoints que requieren autenticación, agrega en Headers:
```
Authorization: EL_TOKEN_QUE_COPIASTE
```

### 4️⃣ Cuarto: Crear Publicación
```
POST http://localhost:3900/api/publication/save
Headers: Authorization: TU_TOKEN
Body: { "text": "Hola mundo!" }
```

### 5️⃣ Quinto: Ver Publicaciones
```
GET http://localhost:3900/api/publication/list/1
Headers: Authorization: TU_TOKEN
```

### 6️⃣ Sexto: Ver MIS Publicaciones (NUEVO)
```
1. Primero obtén tu ID:
GET http://localhost:3900/api/user/profile
Headers: Authorization: TU_TOKEN

2. Luego usa tu ID para ver tus publicaciones:
GET http://localhost:3900/api/publication/user/TU_USER_ID/1
Headers: Authorization: TU_TOKEN
```

### 7️⃣ Séptimo: Eliminar Publicación (NUEVO)
```
DELETE http://localhost:3900/api/publication/remove/PUBLICATION_ID
Headers: Authorization: TU_TOKEN
```

## 📌 NOTAS IMPORTANTES

1. **El servidor debe estar corriendo** en el puerto 3900
2. **MongoDB debe estar activo**
3. **El token** se obtiene del login y debe incluirse en TODOS los endpoints protegidos
4. **Los IDs** de usuarios y publicaciones los obtienes de las respuestas de otros endpoints
5. **Las páginas** empiezan en 1 (por eso usamos /1 al final de algunos endpoints)

## ⚠️ ERRORES COMUNES
- `401 Unauthorized`: Token inválido o no enviado
- `404 Not Found`: ID de usuario/publicación no existe
- `500 Internal Server Error`: Error del servidor o MongoDB desconectado