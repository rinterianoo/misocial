// Script para probar la conexión a MongoDB
const mongoose = require("mongoose");

const testConnection = async () => {
    try {
        console.log("🔍 Probando conexión a MongoDB...");
        
        // Intentar múltiples URLs de conexión
        const urls = [
            "mongodb://127.0.0.1:27017/red_social_db",
            "mongodb://localhost:27017/red_social_db"
        ];

        for (let url of urls) {
            try {
                console.log(`⏳ Intentando: ${url}`);
                await mongoose.connect(url, {
                    serverSelectionTimeoutMS: 3000 // 3 segundos timeout
                });
                console.log(`✅ ¡Conectado exitosamente a MongoDB!`);
                console.log(`📍 URL: ${url}`);
                
                // Mostrar info de la conexión
                const db = mongoose.connection.db;
                const admin = db.admin();
                const info = await admin.serverStatus();
                console.log(`📊 MongoDB Version: ${info.version}`);
                console.log(`🏠 Host: ${info.host}`);
                
                await mongoose.disconnect();
                return true;
            } catch (error) {
                console.log(`❌ Falló: ${url} - ${error.message}`);
            }
        }
        
        console.log("\n🚨 No se pudo conectar a MongoDB");
        console.log("💡 Soluciones:");
        console.log("1. Abre MongoDB Compass y verifica que esté conectado");
        console.log("2. Si Compass funciona, copia la URL de conexión");
        console.log("3. O inicia MongoDB manualmente desde Compass");
        
        return false;
        
    } catch (error) {
        console.log("❌ Error en prueba de conexión:", error.message);
        return false;
    }
};

testConnection();