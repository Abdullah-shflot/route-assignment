Assignment 8

1. Open this folder in a terminal.
2. Run: npm install
3. Copy .env.example to .env, then edit the database settings if needed.
4. Start MongoDB.
5. Run: npm start
6. Import postman_collection.json into Postman. Default URL: http://localhost:3008

Run the collection on an empty assignment database. Run requests in order so the
collection can save the required IDs. Each assignment has its own database and port.

The API is split into config, models, controllers, routes and middleware.
Use lowercase password and phone in JSON. Signup also accepts Password and Phone.
After signup/login, use the returned userId in the query string:
/notes?userId=YOUR_USER_ID
The query name id is also accepted. PATCH /users/:id must match that userId.
This follows the assignment's query-based user identification; no token is required.
Passwords are hashed, and password updates are rejected on PATCH /users/:id.
The title validator runs on creation, updates, replacement and updating all titles.
The note section in the sheet skips B5; the same printed numbers are used here.

Bonus solution: bonus.js
