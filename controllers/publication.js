// Importar modelos
const Publication = require("../models/publication");

// Importar servicios
const followService = require("../services/followService");

// Importar dependencias
const fs = require("fs");
const path = require("path");

// Acciones de prueba
const pruebaPublication = (req, res) => {
    return res.status(200).send({
        message: "Mensaje enviado desde: controllers/publication.js"
    });
}

// Guardar publicación
const save = async (req, res) => {
    // Recoger datos del body
    const params = req.body;

    // Si no me llegan dar respuesta negativa
    if(!params.text){
        return res.status(400).send({
            status: "error",
            message: "Debes enviar el texto de la publicación"
        });
    }

    // Crear y rellenar el objeto del modelo
    let newPublication = new Publication(params);
    newPublication.user = req.user.id;

    try {
        // Guardar objeto en bbdd
        const publicationStored = await newPublication.save();

        if(!publicationStored){
            return res.status(400).send({
                status: "error",
                message: "No se ha guardado la publicación"
            });
        }

        return res.status(200).send({
            status: "success",
            message: "Publicación guardada",
            publicationStored
        });

    } catch(error) {
        return res.status(500).send({
            status: "error",
            message: "Error al guardar publicación"
        });
    }
}

// Sacar una publicación
const detail = async (req, res) => {
    // Sacar id de publicación de la url
    const publicationId = req.params.id;

    try {
        // Find con la condición del id
        const publicationStored = await Publication.findById(publicationId);

        if(!publicationStored){
            return res.status(404).send({
                status: "error",
                message: "No existe la publicación"
            });
        }

        return res.status(200).send({
            status: "success",
            publication: publicationStored
        });

    } catch(error) {
        return res.status(500).send({
            status: "error",
            message: "Error al mostrar la publicación"
        });
    }
}

// Eliminar publicaciones
const remove = async (req, res) => {
    // Sacar el id de la publicación a eliminar
    const publicationId = req.params.id;

    try {
        // Find and delete de la publicación
        const publicationDeleted = await Publication.find({"user": req.user.id, "_id": publicationId}).deleteOne();

        return res.status(200).send({
            status: "success",
            message: "Publicación eliminada",
            publication: publicationId
        });

    } catch(error) {
        return res.status(500).send({
            status: "error",
            message: "Error al eliminar la publicación"
        });
    }
}

// Listar publicaciones de un usuario
const user = async (req, res) => {
    // Sacar el id de usuario
    const userId = req.params.id;

    // Controlar la página
    let page = 1;

    if(req.params.page) page = req.params.page;

    const itemsPerPage = 5;

    try {
        // Find, populate, ordenar y paginar
        const publications = await Publication.paginate(
            {"user": userId},
            {
                page,
                limit: itemsPerPage,
                sort: {created_at: -1},
                populate: {
                    path: 'user',
                    select: '-password -__v -role -email'
                }
            }
        );

        if(!publications || publications.docs.length <= 0){
            return res.status(404).send({
                status: "error",
                message: "No hay publicaciones para mostrar"
            });
        }

        return res.status(200).send({
            status: "success",
            message: "Publicaciones del perfil de usuario",
            page,
            total: publications.totalDocs,
            pages: publications.totalPages,
            publications: publications.docs
        });

    } catch(error) {
        return res.status(500).send({
            status: "error",
            message: "Error al mostrar las publicaciones"
        });
    }
}

// Subir ficheros
const upload = async (req, res) => {
    // Sacar publication id
    const publicationId = req.params.id;

    // Recoger el fichero de imagen y comprobar que existe
    if(!req.file){
        return res.status(404).send({
            status: "error",
            message: "Petición no incluye la imagen"
        });
    }

    // Conseguir el nombre del archivo
    let image = req.file.originalname;

    // Sacar la extensión del archivo
    const imageSplit = image.split(".");
    const extension = imageSplit[1];

    // Comprobar extensión
    if(extension != "png" && extension != "jpg" && extension != "jpeg" && extension != "gif"){
        // Borrar archivo subido
        const filePath = req.file.path;
        const fileDeleted = fs.unlinkSync(filePath);

        // Devolver respuesta negativa
        return res.status(400).send({
            status: "error",
            message: "Extensión del fichero inválida"
        });
    }

    try {
        // Si es correcto, guardar imagen en bbdd
        const publicationUpdated = await Publication.findOneAndUpdate(
            {"user": req.user.id, "_id": publicationId}, 
            {file: req.file.filename}, 
            {new: true}
        );

        if(!publicationUpdated){
            return res.status(500).send({
                status: "error", 
                message: "Error en la subida del archivo"
            });
        }

        // Devolver respuesta
        return res.status(200).send({
            status: "success",
            publication: publicationUpdated,
            file: req.file
        });

    } catch(error) {
        return res.status(500).send({
            status: "error",
            message: "Error en la subida del archivo"
        });
    }
}

// Devolver archivos multimedia
const media = async (req, res) => {
    // Sacar el parámetro de la url
    const file = req.params.file;

    // Montar el path real de la imagen
    const filePath = "./uploads/publications/" + file;

    // Comprobar que existe
    fs.stat(filePath, (error, exists) => {
        if(!exists){
            return res.status(404).send({
                status: "error",
                message: "No existe la imagen"
            });
        }

        // Devolver un file
        return res.sendFile(path.resolve(filePath));
    });
}

// Listar todas las publicaciones (FEED)
const feed = async (req, res) => {
    // Sacar la página actual
    let page = 1;

    if(req.params.page) page = req.params.page;

    // Establecer numero de elementos por página
    let itemsPerPage = 5;

    try {
        // Sacar array de identificadores de usuarios que yo sigo como usuario logueado
        const myFollows = await followService.followUserIds(req.user.id);

        // Find a publicaciones in, ordenar, popular y paginar
        const publications = await Publication.paginate(
            {user: {"$in": myFollows.following}},
            {
                page,
                limit: itemsPerPage,
                sort: {created_at: -1},
                populate: {
                    path: 'user',
                    select: '-password -role -__v -email'
                }
            }
        );

        if(!publications || publications.docs.length <= 0){
            return res.status(500).send({
                status: "error",
                message: "No hay publicaciones para mostrar"
            });
        }

        return res.status(200).send({
            status: "success",
            message: "Feed de publicaciones",
            following: myFollows.following,
            page,
            total: publications.totalDocs,
            pages: publications.totalPages,
            publications: publications.docs
        });

    } catch(error) {
        return res.status(500).send({
            status: "error",
            message: "No se han podido mostrar las publicaciones del feed"
        });
    }
}

// Listar TODAS las publicaciones (para la página principal)
const list = async (req, res) => {
    // Sacar la página actual
    let page = 1;

    if(req.params.page) page = req.params.page;

    // Establecer numero de elementos por página
    let itemsPerPage = 10;

    try {
        // Find a TODAS las publicaciones, ordenar, popular y paginar
        const publications = await Publication.paginate(
            {}, // Sin filtros, mostrar todas
            {
                page,
                limit: itemsPerPage,
                sort: {created_at: -1},
                populate: {
                    path: 'user',
                    select: '-password -role -__v -email'
                }
            }
        );

        if(!publications || publications.docs.length <= 0){
            return res.status(200).send({
                status: "success",
                message: "No hay publicaciones aún",
                page,
                total: 0,
                pages: 0,
                publications: []
            });
        }

        return res.status(200).send({
            status: "success",
            message: "Listado de todas las publicaciones",
            page,
            total: publications.totalDocs,
            pages: publications.totalPages,
            publications: publications.docs
        });

    } catch(error) {
        return res.status(500).send({
            status: "error",
            message: "Error al obtener las publicaciones",
            error: error.message
        });
    }
}

// Exportar acciones
module.exports = {
    pruebaPublication,
    save,
    detail,
    remove,
    user,
    upload,
    media,
    feed,
    list
}