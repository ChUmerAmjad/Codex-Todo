# Todojumbo

Todojumbo is a simple todo list application that provides a backend API for managing tasks. This project is built using TypeScript and Express.js.

## Project Structure

```
Todojumbo
├── src
│   ├── app.ts                # Entry point of the application
│   ├── routes                # Contains route definitions
│   │   ├── index.ts          # Main route setup
│   │   └── tasks.ts          # Task-related routes
│   ├── controllers           # Contains controllers for handling requests
│   │   ├── index.ts          # Controller for the root route
│   │   └── tasksController.ts # Controller for task-related routes
│   ├── models                # Contains data models
│   │   └── task.model.ts     # Model for task structure
│   ├── services              # Contains business logic
│   │   └── taskService.ts    # Service for task-related logic
│   ├── middlewares           # Contains middleware functions
│   │   └── notFound.ts       # Middleware for handling 404 errors
│   └── config                # Configuration files
│       └── db.ts            # Database connection setup
├── package.json              # NPM configuration file
├── tsconfig.json             # TypeScript configuration file
├── .env.example              # Example environment variables
└── README.md                 # Project documentation
```

## Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```
   cd Todojumbo
   ```
3. Install the dependencies:
   ```
   npm install
   ```

## Usage

To start the application, run:
```
npm start
```

The API will be available at `http://localhost:3000/`, and the root route will return `"Todojumbo API running"`.

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any improvements or features.

## License

This project is licensed under the MIT License.