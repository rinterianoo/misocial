// Importar dependencias y módulos
const bcrypt = require("bcrypt");
const User = require("../models/user");
const jwt = require("../services/jwt");
const fs = require("fs");
const path = require("path");

// Importar servicios
const followService = require("../services/followService");

// Acciones de prueba
const pruebaUser = (req, res) => {
    return res.status(200).send({
        message: "Mensaje enviado desde: controllers/user.js",
        usuario: req.user
    });
}

// Registro de usuarios
const register = async (req, res) => {
    // Recoger datos de la petición
    let params = req.body;

    // Comprobar que me llegan bien (+ validación)
    if(!params.name || !params.email || !params.password || !params.nick){
        return res.status(400).json({
            status: "error",
            message: "Faltan datos por enviar"
        });
    }

    try {
        // Control usuarios duplicados
        const users = await User.find({
            $or: [
                {email: params.email.toLowerCase()},
                {nick: params.nick.toLowerCase()}
            ]
        });

        if(users && users.length >= 1){
            return res.status(200).send({
                status: "success",
                message: "El usuario ya existe"
            });
        }

        // Cifrar la contraseña
        let pwd = await bcrypt.hash(params.password, 10);
        params.password = pwd;

        // Crear objeto de usuario
        let user_to_save = new User(params);

        // Guardar usuario en la bbdd
        const userStored = await user_to_save.save();

        if(!userStored){
            return res.status(500).send({status: "error", message: "Error al guardar usuario"});
        }

        // Limpiar objeto a devolver
        const userCreated = userStored.toObject();
        delete userCreated.password;
        delete userCreated.role;

        // Devolver resultado
        return res.status(200).json({
            status: "success",
            message: "Usuario registrado correctamente",
            user: userCreated
        });

    } catch(error) {
        return res.status(500).json({
            status: "error",
            message: "Error en la consulta de usuarios"
        });
    }
}

// Login de usuarios
const login = async (req, res) => {
    // Recoger parámetros body
    let params = req.body;

    if(!params.email || !params.password){
        return res.status(400).send({
            status: "error",
            message: "Faltan datos por enviar"
        });
    }

    try {
        // Buscar en la bbdd si existe
        const user = await User.findOne({email: params.email});

        if(!user){
            return res.status(404).send({status: "error", message: "No existe el usuario"});
        }

        // Comprobar su contraseña
        const pwd = bcrypt.compareSync(params.password, user.password);

        if(!pwd){
            return res.status(400).send({
                status: "error",
                message: "No te has identificado correctamente"
            });
        }

        // Conseguir Token
        const token = jwt.createToken(user);

        // Devolver datos del usuario
        return res.status(200).send({
            status: "success",
            message: "Te has identificado correctamente",
            user: {
                id: user._id,
                name: user.name,
                nick: user.nick
            },
            token
        });

    } catch(error) {
        return res.status(500).send({
            status: "error",
            message: "Error en la consulta"
        });
    }
}

// Perfil de usuario
const profile = async (req, res) => {
    // Recibir el parámetro del id de usuario por la url
    // Si no hay id en params, usar el id del usuario autenticado
    const id = req.params.id || req.user.id;

    try {
        // Consulta para sacar los datos del usuario
        const userProfile = await User.findById(id).select({password: 0, role: 0});

        if(!userProfile){
            return res.status(404).send({
                status: "error",
                message: "El usuario no existe"
            });
        }

        // Info de follow
        const followInfo = await followService.followThisUser(req.user.id, id);

        // Devolver el resultado
        return res.status(200).send({
            status: "success",
            user: userProfile,
            following: followInfo.following,
            follower: followInfo.follower
        });

    } catch(error) {
        return res.status(500).send({
            status: "error",
            message: "Error al consultar el usuario"
        });
    }
}

// Listar usuarios
const list = async (req, res) => {
    // Controlar en que página estamos
    let page = 1;
    if(req.params.page){
        page = req.params.page;
    }
    page = parseInt(page);

    // Consulta con mongoose paginate
    let itemsPerPage = 5;

    try {
        const users = await User.paginate({}, {
            page,
            limit: itemsPerPage,
            select: '-password -email -role -__v'
        });

        if(!users || users.docs.length <= 0){
            return res.status(404).send({
                status: "error",
                message: "No hay usuarios disponibles"
            });
        }

        // Sacar array de ids de los usuarios que me siguen y los que sigo como usuario logueado
        let followUserIds = await followService.followUserIds(req.user.id);

        // Devolver el resultado
        return res.status(200).send({
            status: "success",
            users: users.docs,
            page,
            itemsPerPage,
            total: users.totalDocs,
            pages: users.totalPages,
            user_following: followUserIds.following,
            user_follow_me: followUserIds.followers
        });

    } catch(error) {
        return res.status(500).send({
            status: "error",
            message: "Error al consultar usuarios"
        });
    }
}

// Actualizar datos de usuario
const update = async (req, res) => {
    // Recoger info del usuario a actualizar
    let userIdentity = req.user;
    let userToUpdate = req.body;

    // Eliminar campos sobrantes
    delete userToUpdate.iat;
    delete userToUpdate.exp;
    delete userToUpdate.role;
    delete userToUpdate.image;

    try {
        // Comprobar si el usuario ya existe
        const users = await User.find({
            $or: [
                {email: userToUpdate.email.toLowerCase()},
                {nick: userToUpdate.nick.toLowerCase()}
            ]
        }).exec();

        let userIsset = false;
        users.forEach(user => {
            if(user && user._id != userIdentity.id) userIsset = true;
        });

        if(userIsset){
            return res.status(200).send({
                status: "error",
                message: "El usuario ya existe"
            });
        }

        // Cifrar la contraseña
        if(userToUpdate.password){
            let pwd = await bcrypt.hash(userToUpdate.password, 10);
            userToUpdate.password = pwd;
        } else {
            delete userToUpdate.password;
        }

        // Buscar y actualizar
        const userUpdated = await User.findByIdAndUpdate(userIdentity.id, userToUpdate, {new: true});

        if(!userUpdated){
            return res.status(400).send({status: "error", message: "Error al actualizar"});
        }

        // Devolver respuesta
        return res.status(200).send({
            status: "success",
            message: "Método de actualizar usuario",
            user: userUpdated
        });

    } catch(error) {
        return res.status(500).send({
            status: "error",
            message: "Error al consultar usuarios"
        });
    }
}

// Subir archivos
const upload = async (req, res) => {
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
        const userUpdated = await User.findOneAndUpdate({_id: req.user.id}, {image: req.file.filename}, {new: true});

        if(!userUpdated){
            return res.status(500).send({status: "error", message: "Error en la subida del avatar"});
        }

        // Devolver respuesta
        return res.status(200).send({
            status: "success",
            user: userUpdated,
            file: req.file
        });

    } catch(error) {
        return res.status(500).send({
            status: "error",
            message: "Error en la subida de archivo"
        });
    }
}

// Devolver archivos multimedia
const avatar = async (req, res) => {
    // Sacar el parámetro de la url
    const file = req.params.file;

    // Montar el path real de la imagen
    const filePath = "./uploads/avatars/" + file;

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

// Exportar acciones
module.exports = {
    pruebaUser,
    register,
    login,
    profile,
    list,
    update,
    upload,
    avatar
}