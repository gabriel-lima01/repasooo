const db = require("../models");
const Musica = db.Musica;
const Op = db.Sequelize.Op;

exports.create = (req, res) => {
    if (!req.body.titulo) {
        res.status(400).send({
            message: "El titulo no puede estar vacío!"
        });
        return;
    }

    const musica = {
        titulo: req.body.titulo,
        descripcion: req.body.descripcion,
        artista: req.body.artista,
        duracion: req.body.duracion,
        extencion: req.body.extencion,
        albun: req.body.albun,
        fecha_lanzamiento: req.body.fecha_lanzamiento,
        correo: req.body.correo
    };
    Musica.create(musica)
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message:
                    err.message || "Ocurrió un error al crear la musica."
            });
        });
};

exports.findAll = (req, res) => {
    const titulo = req.query.titulo;
    var condition = titulo ? { titulo: { [Op.iLike]: `%${titulo}%` } } : null;

    Musica.findAll({ where: condition })
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message:
                    err.message || "Ocurrió un error al recuperar la musica."
            });
        });
};

exports.findOne = (req, res) => {
    const titulo = req.params.titulo;

    Musica.findOne({ where: { titulo: titulo } })
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message: "Error al recuperar la musica con titulo=" + titulo
            });
        });
};

exports.update = (req, res) => {
    const titulo = req.params.titulo;

    Musica.update(req.body, {
        where: { titulo: titulo }
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: "Musica actualizado correctamente."
                });
            } else {
                res.send({
                    message: `No se pudo actualizar la musica con titulo=${titulo}. Quizá no se encontró o el cuerpo está vacío!`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "Error al actualizar musica con titulo=" + titulo
            });
        });
};

exports.delete = (req, res) => {
    const titulo = req.params.titulo;

    Musica.destroy({
        where: { titulo: titulo }
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: "Musica eliminada correctamente!"
                });
            } else {
                res.send({
                    message: `No se pudo eliminar la musica con titulo=${titulo}. Quizá no se encontró!`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "No se pudo eliminar la musica con titulo=" + titulo
            });
        });
};

exports.deleteAll = (req, res) => {
    Musica.destroy({
        where: {},
        truncate: false
    })
        .then(nums => {
            res.send({ message: `${nums} Musica fueron eliminados correctamente!` });
        })
        .catch(err => {
            res.status(500).send({
                message:
                    err.message || "Ocurrió un error al eliminar todos los Musica."
            });
        });
};