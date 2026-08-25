// import express and fs modules
const express = require('express');
const fs = require('fs');

// create express app
const app = express();

// middleware to understand JSON data from request body
app.use(express.json());

// path to our json file
const FILE_PATH = './users.json';

// helper function to read data from file
function readData() {
    // create file if it does not exist
    if (!fs.existsSync(FILE_PATH)) {
        fs.writeFileSync(FILE_PATH, '[]'); 
    }
    const data = fs.readFileSync(FILE_PATH, 'utf8');
    return JSON.parse(data);
}

// helper function to save data to file
function writeData(users) {
    fs.writeFileSync(FILE_PATH, JSON.stringify(users, null, 2));
}


// Task 1: Add a new user (POST)
app.post('/user', (req, res) => {
    const users = readData();
    const newUser = req.body; 

    // check if email already exists
    const emailExists = users.find(u => u.email === newUser.email);
    if (emailExists) {
        return res.json({ message: "Email already exists." });
    }

    // create new id
    newUser.id = users.length > 0 ? users[users.length - 1].id + 1 : 1;
    
    // add and save
    users.push(newUser);
    writeData(users);

    res.json({ message: "User added successfully." });
});


// Task 2: Update user by ID from params (PATCH)
app.patch('/user/:id', (req, res) => {
    const users = readData();
    const userId = parseInt(req.params.id); 
    const updates = req.body; 

    const userIndex = users.findIndex(u => u.id === userId);
    
    if (userIndex === -1) {
        return res.json({ message: "User ID not found." });
    }

    // update user data
    users[userIndex] = { ...users[userIndex], ...updates };
    writeData(users);

    res.json({ message: "User updated successfully." });
});


// Task 3: Delete user by ID from params OR body (DELETE)
app.delete('/user/:id?', (req, res) => {
    const users = readData();
    
    // get ID from URL params IF exists, OR get it from the body
    const userId = req.params.id ? parseInt(req.params.id) : parseInt(req.body.id);

    const userIndex = users.findIndex(u => u.id === userId);
    
    if (userIndex === -1) {
        return res.json({ message: "User ID not found." });
    }

    // remove user and save
    users.splice(userIndex, 1);
    writeData(users);

    res.json({ message: "User deleted successfully." });
});


// Task 4: Get user by name from query (GET)
// Route will look like: /user/getByName?name=ali
app.get('/user/getByName', (req, res) => {
    const users = readData();
    const nameQuery = req.query.name;

    if (!nameQuery) {
        return res.json({ message: "User name not found." });
    }

    const user = users.find(u => u.name.toLowerCase() === nameQuery.toLowerCase());
    
    if (!user) {
        return res.json({ message: "User name not found." });
    }

    res.json(user);
});


// Task 5: Get all users (GET)
app.get('/user', (req, res) => {
    const users = readData();
    // return all users array
    res.json(users);
});


// Task 6: Filter users by minimum age (GET)
// Route will look like: /user/filter?minAge=25
app.get('/user/filter', (req, res) => {
    const users = readData();
    const minAge = parseInt(req.query.minAge);

    // filter users to get only age >= minAge
    const filteredUsers = users.filter(u => u.age >= minAge);
    
    if (filteredUsers.length === 0) {
        return res.json({ message: "no user found" });
    }

    res.json(filteredUsers);
});


// Task 7: Get user by ID (GET)
app.get('/user/:id', (req, res) => {
    const users = readData();
    // get id from URL parameters
    const userId = parseInt(req.params.id);

    const user = users.find(u => u.id === userId);
    
    if (!user) {
        return res.json({ message: "User not found." });
    }

    res.json(user);
});


// Start listening on port 3000
app.listen(3000, () => {
    console.log('Express server is running on port 3000!');
});