// Importar dependencias
const express = require("express");
const cors = require("cors");

// Conexión a base de datos
const connection = require("./database/connection");

// Crear servidor de Node
const app = express();
const puerto = 3900;

// Configurar cors
app.use(cors());

// Servir archivos estáticos
app.use(express.static('public'));

// Convertir body a objeto js
app.use(express.json());
app.use(express.urlencoded({extended:true}));

// Configurar rutas
const UserRoutes = require("./routes/user");
const PublicationRoutes = require("./routes/publication");
const FollowRoutes = require("./routes/follow");

app.use("/api/user", UserRoutes);
app.use("/api/publication", PublicationRoutes);
app.use("/api/follow", FollowRoutes);

// Ruta principal que sirve el frontend
app.get("/", (req, res) => {
    return res.sendFile(__dirname + "/public/index.html");
});

// Ruta de prueba
app.get("/ruta-de-prueba", (req, res) => {
    return res.status(200).json({
        "id": 1,
        "nombre": "Red Social",
        "autor": "Estudiante UMG",
        "mensaje": "API funcionando correctamente! ✅",
        "puerto": puerto,
        "endpoints": {
            "usuarios": "/api/user",
            "publicaciones": "/api/publication", 
            "follows": "/api/follow"
        }
    });
});

// Poner servidor a escuchar peticiones http
app.listen(puerto, () => {
    console.log("Servidor de Node corriendo en el puerto: ", puerto);
    console.log("🌐 Accede a: http://localhost:" + puerto + "/ruta-de-prueba");
});

// Conexión a la base de datos
connection();