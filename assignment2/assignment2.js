// import required node.js modules
const path = require('path');
const fs = require('fs');
const os = require('os');
const EventEmitter = require('events');
const zlib = require('zlib');
const { pipeline } = require('stream');

// Q1:
function logPathAndDir() {
    // print current file and folder
    console.log({ File: __filename, Dir: __dirname });
}
logPathAndDir(); 

// Q2:
function getFileName(filePath) {
    // get only the file name
    return path.basename(filePath);
}
console.log(getFileName("/user/files/report.pdf")); // "report.pdf"

// Q3:
function buildPath(pathObj) {
    // make path from object
    return path.format(pathObj);
}
console.log(buildPath({ dir: "/folder", name: "app", ext: ".js" })); // "/folder/app.js"

// Q4:
function getFileExt(filePath) {
    // get file extension
    return path.extname(filePath);
}
console.log(getFileExt("/docs/readme.md")); // ".md"

// Q5:
function parsePath(filePath) {
    // parse path to object
    const parsed = path.parse(filePath);
    return { Name: parsed.name, Ext: parsed.ext };
}
console.log(parsePath("/home/app/main.js")); // { Name: 'main', Ext: '.js' }

// Q6:
function checkAbsolute(filePath) {
    // check if path is absolute
    return path.isAbsolute(filePath);
}
console.log(checkAbsolute("/home/user/file.txt")); // true

// Q7:
function joinSegments(p1, p2, p3) {
    // join parts together
    return path.join(p1, p2, p3);
}
console.log(joinSegments("src", "components", "App.js")); // "src/components/App.js" (or with \ on Windows)

// Q8:
function resolvePath(relativePath) {
    // get full path
    return path.resolve(relativePath);
}
console.log(resolvePath("./index.js")); // "/home/user/project/src/index.js" (depends on your current path)

// Q9:
function joinTwoPaths(path1, path2) {
    // join two paths
    return path.join(path1, path2);
}
console.log(joinTwoPaths("/folder1", "folder2/file.txt")); // "/folder1/folder2/file.txt"

// Q10:
function deleteFileAsync(filePath) {
    // delete file async
    fs.unlink(filePath, (err) => {
        if (err) {
            console.log("Error deleting file");
        } else {
            const fileName = path.basename(filePath);
            console.log(`The ${fileName} is deleted.`);
        }
    });
}
// deleteFileAsync("/path/to/file.txt"); // (Uncomment to test if file exists)

// Q11:
function createFolderSync(folderPath) {
    // create folder sync
    try {
        fs.mkdirSync(folderPath);
        console.log("Success");
    } catch (err) {
        console.log("Folder already exists or error");
    }
}
// createFolderSync("./newFolder"); // (Uncomment to test)

// Q12:
const myEmitter = new EventEmitter();
// listen for start event
myEmitter.on('start', () => {
    console.log("Welcome event triggered!");
});
myEmitter.emit('start'); // Welcome event triggered!

// Q13:
// listen for login event
myEmitter.on('login', (username) => {
    console.log(`User logged in: ${username}`);
});
myEmitter.emit('login', "Ahmed"); // User logged in: Ahmed

// Q14:
function readFileSync(filePath) {
    // read file sync
    try {
        const content = fs.readFileSync(filePath, 'utf8');
        console.log(`the file content => "${content}"`);
    } catch (err) {
        console.log("File not found");
    }
}
// readFileSync("./notes.txt"); // (Uncomment to test if file exists)

// Q15:
function writeAsync(filePath, content) {
    // write to file async
    fs.writeFile(filePath, content, (err) => {
        if (err) console.log("Write error");
        else console.log("File saved");
    });
}
// writeAsync("./async.txt", "Async save"); // (Uncomment to test)

// Q16:
function checkExists(targetPath) {
    // check if file or folder exists
    return fs.existsSync(targetPath);
}
console.log(checkExists("./notes.txt")); // true or false

// Q17:
function getOsInfo() {
    // get os platform and arch
    return { Platform: os.platform(), Arch: os.arch() };
}
console.log(getOsInfo()); // { Platform: 'win32', Arch: 'x64' }

// Q18:
function readInChunks(filePath) {
    // read file stream
    const readStream = fs.createReadStream(filePath, 'utf8');
    readStream.on('data', (chunk) => {
        console.log("log each chunk:");
        console.log(chunk);
    });
}
// readInChunks("./big.txt"); // (Uncomment to test)

// Q19:
function copyWithStreams(source, dest) {
    // copy file stream
    const readStream = fs.createReadStream(source);
    const writeStream = fs.createWriteStream(dest);
    
    readStream.pipe(writeStream);
    
    writeStream.on('finish', () => {
        console.log("File copied using streams");
    });
}
// copyWithStreams("./source.txt", "./dest.txt"); // (Uncomment to test)

// Q20:
function compressFile(source, dest) {
    // compress file stream
    const gzip = zlib.createGzip();
    const readStream = fs.createReadStream(source);
    const writeStream = fs.createWriteStream(dest);

    pipeline(readStream, gzip, writeStream, (err) => {
        if (err) {
            console.log("Pipeline failed", err);
        } else {
            console.log("File compressed successfully");
        }
    });
}
// compressFile("./data.txt", "./data.txt.gz"); // (Uncomment to test)