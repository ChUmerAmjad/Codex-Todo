import { Sequelize } from 'sequelize';
import path from 'path';

const dbPath = process.env.DB_PATH || path.resolve(__dirname, '../../database.sqlite');

export const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: dbPath,
    logging: false,
});

export async function initDb(): Promise<void> {
    try {
        await sequelize.authenticate();
        // models will be registered/imported elsewhere before sync
        await sequelize.sync({ alter: true }); // apply simple migrations
        // eslint-disable-next-line no-console
        console.log('Database connected and synced:', dbPath);
    } catch (err) {
        // eslint-disable-next-line no-console
        console.error('Unable to connect to the database:', err);
        throw err;
    }
}