const http = require('http');
const fs = require('fs');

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
function saveData(users) {
    fs.writeFileSync(FILE_PATH, JSON.stringify(users, null, 2));
}

// create our server
const server = http.createServer((req, res) => {
    // make sure response is json
    res.setHeader('Content-Type', 'application/json');

    const url = req.url;
    const method = req.method;

    // Q4: Get all users
    if (url === '/user' && method === 'GET') {
        const users = readData();
        res.end(JSON.stringify(users));
        return;
    }

    // Q1: Add a new user
    if (url === '/user' && method === 'POST') {
        let body = '';
        // get data from request
        req.on('data', (chunk) => {
            body += chunk.toString();
        });

        // when data finishes loading
        req.on('end', () => {
            const newUser = JSON.parse(body);
            const users = readData();

            // check if email exists
            const emailExists = users.find(u => u.email === newUser.email);
            if (emailExists) {
                res.end(JSON.stringify({ message: "Email already exists." }));
                return;
            }

            // create new id
            const newId = users.length > 0 ? users[users.length - 1].id + 1 : 1;
            newUser.id = newId;

            // add and save
            users.push(newUser);
            saveData(users);

            res.end(JSON.stringify({ message: "User added successfully." }));
        });
        return;
    }

    // Handle routes with ID like /user/1 or /user/99
    if (url.startsWith('/user/')) {
        // split url to get id (e.g. [' ', 'user', '1'])
        const urlParts = url.split('/');
        const userId = parseInt(urlParts[2]);
        
        const users = readData();
        const userIndex = users.findIndex(u => u.id === userId);

        // Q5: Get user by ID
        if (method === 'GET') {
            if (userIndex !== -1) {
                res.end(JSON.stringify(users[userIndex]));
            } else {
                res.end(JSON.stringify({ message: "User not found." }));
            }
            return;
        }

        // Q3: Delete user by ID
        if (method === 'DELETE') {
            if (userIndex !== -1) {
                // remove user from array
                users.splice(userIndex, 1);
                // save new data to file
                saveData(users);
                res.end(JSON.stringify({ message: "User deleted successfully." }));
            } else {
                res.end(JSON.stringify({ message: "User ID not found." }));
            }
            return;
        }

        // Q2: Update user by ID
        if (method === 'PATCH') {
            if (userIndex === -1) {
                res.end(JSON.stringify({ message: "User ID not found." }));
                return;
            }

            let body = '';
            req.on('data', (chunk) => {
                body += chunk.toString();
            });

            req.on('end', () => {
                const updates = JSON.parse(body);
                
                // update only the provided fields
                users[userIndex] = { ...users[userIndex], ...updates };
                saveData(users);

                // return success message
                res.end(JSON.stringify({ message: "User updated successfully." }));
            });
            return;
        }
    }

    // if route not found
    res.statusCode = 404;
    res.end(JSON.stringify({ message: "Route not found" }));
});

// start listening on port 3000
server.listen(3000, () => {
    console.log('Server is running on port 3000.. send your requests!');
});