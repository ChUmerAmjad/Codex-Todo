import express from 'express';
import { config } from 'dotenv';
import { setRoutes } from './routes/index';
import { initDb } from './config/db';
import './models/task.model'; // ensure model is registered

// Load environment variables from .env file
config();

const app = express();
app.use(express.json());

// register routes
setRoutes(app);

// 404 for undefined routes
app.use((req, res) => {
    res.status(404).send('Not Found');
});

const PORT = process.env.PORT || 3000;

async function start() {
    try {
        await initDb();
        app.listen(PORT, () => {
            // eslint-disable-next-line no-console
            console.log(`Todojumbo listening on port ${PORT}`);
        });
    } catch (err) {
        // eslint-disable-next-line no-console
        console.error('Failed to start app due to DB init error');
        process.exit(1);
    }
}

start();