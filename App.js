const express = require('express');
const app = express();

const tasksRouter = require('./tasksRoutes.js');

app.use(express.json());

app.use('/tasks', tasksRouter);

app.listen(3001, () => {
    console.log('API de tâches est démarrée sur http://localhost:3001');
});