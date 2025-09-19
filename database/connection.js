// Configuración de conexión a MongoDB
const mongoose = require("mongoose");

const connection = async() => {
    try {
        // Configuraciones de conexión
        const options = {
            serverSelectionTimeoutMS: 5000, // 5 segundos
            maxPoolSize: 10,
        };

        // URLs para probar
        const urls = [
            "mongodb://127.0.0.1:27017/red_social_db",
            "mongodb://localhost:27017/red_social_db"
        ];

        console.log("🔍 Intentando conectar a MongoDB...");
        
        for (let url of urls) {
            try {
                console.log(`⏳ Probando: ${url}`);
                await mongoose.connect(url, options);
                console.log("✅ Conectado correctamente a la base de datos red_social_db !!");
                return; // Salir si la conexión es exitosa
            } catch (err) {
                console.log(`❌ Falló ${url}: ${err.message}`);
            }
        }
        
        // Si llegamos aquí, ninguna conexión funcionó
        throw new Error("No se pudo conectar a ninguna URL de MongoDB");
        
    } catch(error) {
        console.log("🚨 Error al conectar a la base de datos:", error.message);
        console.log("\n💡 Soluciones:");
        console.log("1. Verifica que MongoDB esté ejecutándose");
        console.log("2. Abre MongoDB Compass y prueba la conexión");
        console.log("3. Si Compass funciona, revisa la URL de conexión");
        console.log("4. La aplicación seguirá funcionando sin base de datos");
        console.log("\n⚠️  Funcionalidades limitadas sin MongoDB");
    }
}

module.exports = connection;