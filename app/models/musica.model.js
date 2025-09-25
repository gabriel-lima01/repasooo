module.exports = (sequelize, Sequelize) => {
    const Musica = sequelize.define("musica", {
        titulo: {
            type: Sequelize.STRING,
        },
        descripcion: {
            type: Sequelize.STRING,
        },
        artista: {
            type: Sequelize.STRING,
        },
        duracion: {
            type: Sequelize.NUMERIC,
        },
        extencion: {
            type: Sequelize.STRING,
        },
         albun: {
            type: Sequelize.STRING,
        },
         fecha_lanzamiento: {
            type: Sequelize.DATE,
        }
    });

    return Musica;
};