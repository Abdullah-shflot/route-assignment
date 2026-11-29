Assignment 5

1. Open this folder in a terminal.
2. Run: npm install
3. Copy .env.example to .env, then edit the database settings if needed.
4. Start MySQL.
5. Run: npm start
6. Import postman_collection.json into Postman. Default URL: http://localhost:3005

Run the collection on an empty assignment database. Run requests in order so the
collection can save the required IDs. Each assignment has its own database and port.

The API is split into config, models, controllers and routes.
The database and tables are created at startup.
For the ownership exercises, send userId in the request body, as in the sheet.
User creation/update intentionally uses validate: false for task A2. The separate
beforeCreate name hook still applies when a new user is created.

Bonus solution: bonus.js
