const express = require("express");
const router = express.Router();
const multer = require("multer");

// Importar controlador
const PublicationController = require("../controllers/publication");

// Importar middleware
const auth = require("../middlewares/auth");

// Configuración de subida
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "./uploads/publications/")
    },
    filename: (req, file, cb) => {
        cb(null, "pub-"+Date.now()+"-"+file.originalname);
    }
});

const uploads = multer({storage});

// Definir rutas
router.get("/prueba-publication", auth.auth, PublicationController.pruebaPublication);
router.post("/save", auth.auth, PublicationController.save);
router.get("/detail/:id", auth.auth, PublicationController.detail);
router.delete("/remove/:id", auth.auth, PublicationController.remove);
router.get("/user/:id/:page?", auth.auth, PublicationController.user);
router.post("/upload/:id", [auth.auth, uploads.single("file0")], PublicationController.upload);
router.get("/media/:file", PublicationController.media);
router.get("/feed/:page?", auth.auth, PublicationController.feed);
router.get("/list/:page?", auth.auth, PublicationController.list);

// Exportar router
module.exports = router;