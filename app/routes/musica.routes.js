module.exports = app => {
    const musica = require("../controllers/musica.controller.js");    
    const router = require("express").Router();
    // Crear un nuevo
    router.post("/", musica.create);
    // Obtener todo
    router.get("/", musica.findAll);
    // Obtener por título
    router.get("/titulo/:titulo", musica.findOne);
    // Actualizar por título
    router.put("/titulo/:titulo", musica.update);
    // Eliminar por título
    router.delete("/titulo/:titulo", musica.delete);

    app.use('/api/musica', router);
};
