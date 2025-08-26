const express = require('express');
const router = express.Router();

let tasks = [];

router.get('/', (req, res) => {
    res.json(tasks);
});

router.post('/', (req, res) => {
    const newTask = req.body;
    if (newTask && newTask.title) {
        newTask.id = tasks.length + 1;
        newTask.completed = false; 
        tasks.push(newTask);
        res.status(201).json(newTask);
    } else {
        res.status(400).json({ error: 'La tâche doit avoir un titre.' });
    }
});

module.exports = router;