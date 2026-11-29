Assignment 7

1. Open this folder in a terminal.
2. Run: npm install
3. Copy .env.example to .env, then edit the database settings if needed.
4. Start MongoDB.
5. Run: npm start
6. Import postman_collection.json into Postman. Default URL: http://localhost:3007

Run the collection on an empty assignment database. Run requests in order so the
collection can save the required IDs. Each assignment has its own database and port.

Express solution: config, controllers and routes.
Shell solution: mongosh-solutions.txt. Paste it into mongosh, or run:
mongosh --file mongosh-solutions.txt
The shell file uses assignment7_shell, separate from the API database assignment7.
Create books and capped logs before inserting documents. Creating them again gives
an error because the collection already exists.
Task 15 uses DELETE /books/before-year?year=2000 (the sheet has a method typo).
The log book_id is stored as an ObjectId for the lookup in task 19.

Bonus solution: bonus.js
