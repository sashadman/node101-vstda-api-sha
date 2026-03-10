const server = require('./app');
const PORT = 8484;
server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
//presentation:
/*This Express app exposes a small REST API for todo items.
It uses in-memory mock data, Morgan for request logging, and express.json() to parse JSON request bodies.
The routes let the client check server status, read all todo items, read one item by id, create a new item, and delete an item by id.
Each route returns JSON and the correct HTTP status code based on the contract.*/