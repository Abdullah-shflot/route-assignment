Assignment 4

1. Open this folder in a terminal.
2. Run: npm install
3. Copy .env.example to .env, then edit the database settings if needed.
4. Start MySQL.
5. Run: npm start
6. Import postman_collection.json into Postman. Default URL: http://localhost:3004

Run the collection on an empty assignment database. Run requests in order so the
collection can save the required IDs. Each assignment has its own database and port.

Parts 1 and 2: database-design.pdf, with matching SQL in design-schema.sql.
Part 3: server.js. It creates store_db and its tables at startup.
Tasks 14-16: run permissions.sql as a MySQL administrator. The script uses store_db;
change it if DB_NAME was changed. The store_manager account password is in the script.
POST /insert-data adds the sample data. Run it once on the empty database.
POST /db-modify runs all four schema changes together. The collection uses the four
separate endpoints instead; do not run both methods for the same exercise.

Bonus solution: bonus.txt
