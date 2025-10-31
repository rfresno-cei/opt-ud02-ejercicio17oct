const express = require('express');
const app = express();

app.use(express.json());

simulacion = {
    "Luis": [7.8, 5, 9.3],
    "José": [5.6, 8, 2.5],
    "Laura": [8.2, 7.9, 9.4]
};

app.get('/estudiantes/:nombre/notas', (req, res) => {
    const nombre = req.params.nombre;
    const notas = simulacion[nombre];
    if (!notas) {
        res.sendStatus(404);
    }
    res.send(notas);
});

app.post('/estudiantes', (req, res) => {
    // {"Pepito" : [1, 3, 5]}
    const nombre = Object.keys(req.body)[0];
    const notas = simulacion[nombre];
    if (notas) {
        res.sendStatus(400);
    }
    Object.assign(simulacion, req.body);
    res.send("Estudiante añadido");
});

app.post('/estudiantes/:nombre/notas', (req, res) => {
    // 10
    const nombre = req.params.nombre;
    simulacion[nombre].push(req.body.nota);
    res.send("Nota añadida");
});

app.delete('/estudiantes/:nombre', (req, res) => {
    const nombre = req.params.nombre;
    delete simulacion[nombre];
    res.send("Estudiante eliminado");
});

app.get('/estudiantes/:nombre/media', (req, res) => {
    const nombre = req.params.nombre;
    const notas = simulacion[nombre];
    let suma = 0;
    for (let i = 0; i < notas.length; i++) {
        suma += notas[i];
    }
    const media = suma / notas.length;
    res.send({"media": media});
});

app.get('/estudiantes/media', (req, res) => {
    let totalnotas = 0;
    let numerototal = 0;
    const estudiantes = Object.keys(simulacion); // Lista de estudiantes
    for (let i = 0; i < estudiantes.length; i++) {
        const nombre = estudiantes[i]; // Saca el estudiante i
        const notas = simulacion[nombre];
        for (let j = 0; j < notas.length; j++) {
            totalnotas += notas[j];
            numerototal++;
        }
    }
    const media = totalnotas / numerototal;
    res.send({"media": media});
});

app.listen(3030, () => {
    console.log("El servidor está funcionando");
});