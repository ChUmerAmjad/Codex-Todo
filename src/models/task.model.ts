import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config/db';

export interface TaskAttributes {
    id: number;
    title: string;
    description?: string | null;
    status: 'pending' | 'done' | string;
    created_at: Date;
}

export interface TaskCreationAttributes extends Optional<TaskAttributes, 'id' | 'description' | 'created_at'> {}

export class Task extends Model<TaskAttributes, TaskCreationAttributes> implements TaskAttributes {
    public id!: number;
    public title!: string;
    public description!: string | null;
    public status!: 'pending' | 'done' | string;
    public created_at!: Date;
}

Task.init(
    {
        id: {
            type: DataTypes.INTEGER.UNSIGNED,
            autoIncrement: true,
            primaryKey: true,
        },
        title: {
            type: DataTypes.STRING(255),
            allowNull: false,
        },
        description: {
            type: DataTypes.TEXT,
            allowNull: true,
            defaultValue: null,
        },
        status: {
            type: DataTypes.STRING(50),
            allowNull: false,
            defaultValue: 'pending',
        },
        created_at: {
            type: DataTypes.DATE,
            allowNull: false,
            defaultValue: DataTypes.NOW,
        },
    },
    {
        sequelize,
        tableName: 'tasks',
        timestamps: false, // using created_at explicitly
    }
);

export default Task;