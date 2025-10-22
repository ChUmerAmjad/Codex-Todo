import { Request, Response } from 'express';
import Task from '../models/task.model';

export default class TasksController {
    // Create a new task
    async create(req: Request, res: Response) {
        try {
            const { title, description } = req.body;
            if (!title || typeof title !== 'string' || title.trim() === '') {
                return res.status(400).json({ error: 'Title is required' });
            }

            const task = await Task.create({
                title: title.trim(),
                description: description ?? null,
                status: 'pending',
            });

            return res.status(201).json({ message: 'Task created', task });
        } catch (err) {
            // eslint-disable-next-line no-console
            console.error('Create task error:', err);
            return res.status(500).json({ error: 'Internal server error' });
        }
    }

    // Delete a task by id
    async deleteTask(req: Request, res: Response) {
        try {
            const id = Number(req.params.id);
            if (Number.isNaN(id) || id <= 0) {
                return res.status(400).json({ error: 'Invalid id parameter' });
            }

            const deleted = await Task.destroy({ where: { id } });
            if (!deleted) {
                return res.status(404).json({ error: 'Task not found' });
            }

            return res.json({ message: 'Task deleted', id });
        } catch (err) {
            // eslint-disable-next-line no-console
            console.error('Delete task error:', err);
            return res.status(500).json({ error: 'Internal server error' });
        }
    }

    // Update status for a task (expects { status: 'pending' | 'done' })
    async updateStatus(req: Request, res: Response) {
        try {
            const id = Number(req.params.id);
            const { status } = req.body;

            if (Number.isNaN(id) || id <= 0) {
                return res.status(400).json({ error: 'Invalid id parameter' });
            }
            if (!status || (status !== 'pending' && status !== 'done')) {
                return res.status(400).json({ error: "Status must be 'pending' or 'done'" });
            }

            const task = await Task.findByPk(id);
            if (!task) {
                return res.status(404).json({ error: 'Task not found' });
            }

            task.status = status;
            await task.save();

            return res.json({ message: 'Task status updated', task });
        } catch (err) {
            // eslint-disable-next-line no-console
            console.error('Update status error:', err);
            return res.status(500).json({ error: 'Internal server error' });
        }
    }

    // Get all tasks
    async getAll(req: Request, res: Response) {
        try {
            const tasks = await Task.findAll({ order: [['created_at', 'DESC']] });
            return res.json({ message: 'Tasks retrieved', tasks });
        } catch (err) {
            // eslint-disable-next-line no-console
            console.error('Get all tasks error:', err);
            return res.status(500).json({ error: 'Internal server error' });
        }
    }

    // Get single task by id
    async getOne(req: Request, res: Response) {
        try {
            const id = Number(req.params.id);
            if (Number.isNaN(id) || id <= 0) {
                return res.status(400).json({ error: 'Invalid id parameter' });
            }

            const task = await Task.findByPk(id);
            if (!task) {
                return res.status(404).json({ error: 'Task not found' });
            }

            return res.json({ message: 'Task retrieved', task });
        } catch (err) {
            // eslint-disable-next-line no-console
            console.error('Get task error:', err);
            return res.status(500).json({ error: 'Internal server error' });
        }
    }
}