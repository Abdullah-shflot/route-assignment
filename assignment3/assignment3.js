/*
1. What is the Node.js Event Loop?
The Event Loop is like a traffic cop in Node.js. Since Node.js can only do one thing at a time (single-threaded), the Event Loop helps it handle many tasks without stopping. It sends heavy tasks to the background and brings the results back to the main program when they are ready.

2. What is Libuv and What Role Does It Play in Node.js?
Libuv is a hidden C library that acts like the "muscles" of Node.js. Its main job is to take slow or heavy tasks (like reading files or connecting to a database) and do them in the background so the main application does not freeze.

3. How Does Node.js Handle Asynchronous Operations Under the Hood?
When Node.js sees an asynchronous task, it does not stop and wait. It gives the task to Libuv to handle in the background and moves on to the next line of code. When Libuv finishes the task, the Event Loop brings the result back to our main code to use it.

4. What is the Difference Between the Call Stack, Event Queue, and Event Loop in Node.js?
- Call Stack (The Workplace): It executes our code line by line, one task at a time.
- Event Queue (The Waiting Room): When background tasks are finished, their results wait here in a line.
- Event Loop (The Organizer): It watches the Call Stack. If the Call Stack is empty, it takes the first ready task from the Event Queue and puts it into the Call Stack to run.

5. What is the Node.js Thread Pool and How to Set the Thread Pool Size?
The Thread Pool is a backup team of workers (4 workers by default) provided by Libuv. Node.js uses them for very heavy tasks. You can change the number of workers by adding this line at the start of your application:
process.env.UV_THREADPOOL_SIZE = 8;

6. How Does Node.js Handle Blocking and Non-Blocking Code Execution?
- Blocking (Stops the app): If you write synchronous code (like readFileSync), Node.js will freeze and wait until the task is completely finished. No other user can use the app during this time.
- Non-Blocking (Keeps the app running): If you write asynchronous code (like readFile), Node.js sends the task to the background and continues serving other users without stopping.

*/