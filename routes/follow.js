const express = require("express");
const router = express.Router();

// Importar controlador
const FollowController = require("../controllers/follow");

// Importar middleware
const auth = require("../middlewares/auth");

// Definir rutas
router.get("/prueba-follow", auth.auth, FollowController.pruebaFollow);
router.post("/save", auth.auth, FollowController.save);
router.delete("/unfollow/:id", auth.auth, FollowController.unfollow);
router.get("/following/:id?/:page?", auth.auth, FollowController.following);
router.get("/followers/:id?/:page?", auth.auth, FollowController.followers);

// Exportar router
module.exports = router;