import express from 'express';
import IndexController from '../controllers/index';
import TasksController from '../controllers/tasksController';

const indexController = new IndexController();
const tasksController = new TasksController();

export function setRoutes(app: express.Application) {
    // root
    app.get('/', indexController.getIndex.bind(indexController));

    // Phase 2 routes — delegate to controllers (dummy responses for now)
    app.post('/create', tasksController.create.bind(tasksController));
    app.delete('/delete/:id', tasksController.deleteTask.bind(tasksController));
    app.post('/task/:id/status', tasksController.updateStatus.bind(tasksController));
    app.get('/tasks', tasksController.getAll.bind(tasksController));
    app.get('/task/:id', tasksController.getOne.bind(tasksController));
}