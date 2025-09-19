// Importar modelo
const Follow = require("../models/follow");
const User = require("../models/user");

// Importar servicios
const followService = require("../services/followService");

// Acciones de prueba
const pruebaFollow = (req, res) => {
    return res.status(200).send({
        message: "Mensaje enviado desde: controllers/follow.js"
    });
}

// Acción de guardar un follow
const save = async (req, res) => {
    // Conseguir datos por body
    const params = req.body;

    // Sacar id del usuario identificado
    const identity = req.user;

    // Crear objeto con modelo follow
    let userToFollow = new Follow({
        user: identity.id,
        followed: params.followed
    });

    try {
        // Guardar objeto en bbdd
        const followStored = await userToFollow.save();

        if(!followStored){
            return res.status(500).send({
                status: "error",
                message: "No se ha podido seguir al usuario"
            });
        }

        return res.status(200).send({
            status: "success",
            identity: req.user,
            follow: followStored
        });

    } catch(error) {
        return res.status(500).send({
            status: "error",
            message: "Error al seguir al usuario"
        });
    }
}

// Acción de borrar un follow
const unfollow = async (req, res) => {
    // Recoger el id del usuario identificado
    const userId = req.user.id;

    // Recoger el id del usuario que sigo
    const followedId = req.params.id;

    try {
        // Find de las coincidencias y hacer remove
        const followDeleted = await Follow.find({
            "user": userId,
            "followed": followedId
        }).deleteOne();

        return res.status(200).send({
            status: "success",
            message: "Follow eliminado correctamente"
        });

    } catch(error) {
        return res.status(500).send({
            status: "error", 
            message: "No se ha podido dejar de seguir"
        });
    }
}

// Acción listado de usuarios que cualquier usuario está siguiendo
const following = async (req, res) => {
    // Sacar el id del usuario identificado
    let userId = req.user.id;

    // Comprobar si me llega el id por parámetro en url
    if(req.params.id) userId = req.params.id;

    // Comprobar si me llega la página, si no la página 1
    let page = 1;

    if(req.params.page) page = req.params.page;

    // Usuarios por página quiero mostrar
    const itemsPerPage = 5;

    try {
        // Find a follow, popular datos de los usuarios y paginar
        const follows = await Follow.paginate(
            {user: userId}, 
            {
                page,
                limit: itemsPerPage,
                populate: {
                    path: "user followed",
                    select: "-password -role -__v"
                }
            }
        );

        // Sacar array de ids de los usuarios que me siguen y los que sigo como usuario logueado
        let followUserIds = await followService.followUserIds(req.user.id);

        return res.status(200).send({
            status: "success",
            message: "Listado de usuarios que estoy siguiendo",
            follows,
            user_following: followUserIds.following,
            user_follow_me: followUserIds.followers
        });

    } catch(error) {
        return res.status(500).send({
            status: "error",
            message: "Error al listar seguimientos"
        });
    }
}

// Acción listado de usuarios que siguen a cualquier otro usuario
const followers = async (req, res) => {
    // Sacar el id del usuario identificado
    let userId = req.user.id;

    // Comprobar si me llega el id por parámetro en url
    if(req.params.id) userId = req.params.id;

    // Comprobar si me llega la página, si no la página 1
    let page = 1;

    if(req.params.page) page = req.params.page;

    // Usuarios por página quiero mostrar
    const itemsPerPage = 5;

    try {
        // Find a follow, popular datos de los usuarios y paginar con mongoose paginate
        const follows = await Follow.paginate(
            {followed: userId}, 
            {
                page,
                limit: itemsPerPage,
                populate: {
                    path: "user",
                    select: "-password -role -__v"
                }
            }
        );

        // Sacar array de ids de los usuarios que me siguen y los que sigo como usuario logueado
        let followUserIds = await followService.followUserIds(req.user.id);

        return res.status(200).send({
            status: "success",
            message: "Listado de usuarios que me siguen",
            follows,
            user_following: followUserIds.following,
            user_follow_me: followUserIds.followers
        });

    } catch(error) {
        return res.status(500).send({
            status: "error",
            message: "Error al listar seguidores"
        });
    }
}

// Exportar acciones
module.exports = {
    pruebaFollow,
    save,
    unfollow,
    following,
    followers
}