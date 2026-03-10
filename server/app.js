const express = require('express');// imports the express library to build server and define routes
const morgan = require('morgan');//imports morgan that log requests in the terminal
//helps to see which routs was hit, what method was used and what status code was returned
const app = express();//creats express application object that we can use to define routes and middleware for our server

app.use(morgan('dev'));// adds morgan middleware. logically, every request that comes into the app passes through morgan, and morgan logs it in the terminal.
app.use(express.json());// tells express to parse incoming json request bodies.
// without this, req.body would be undefined in the POST route

const todoItems = [//creats inmemory data array. todos are only stored while server is running
  {// important to know when you stop and restart the server, the array  resets back to these original 3 items.
    todoItemId: 0,// if a client rends this json. express reads it places it into req.body.
    name: 'an item',
    priority: 3,
    completed: false
  },
  {
    todoItemId: 1,// unique identifier for each todo item. used to find specific items when handling requests that target a specific item, such as GET /api/TodoItems/:id or DELETE /api/TodoItems/:id  
    name: 'another item',//item text
    priority: 2,//importance level of the item. higher number means higher priority
    completed: false //completed = finished or not. true means the item is done, false means it is still pending. this can be used to filter items based on their completion status.
  },
  {
    todoItemId: 2,
    name: 'a done item',
    priority: 1,
    completed: true
  }
];
//this below status route handles a GET request to /. it sends back status code 200 and json body
app.get('/', (req, res) => {
  res.status(200).json({ status: 'ok' });// logical flow when someone request GET / express mathced this route and send back status object
  //this is the health check rout
});
//get all todo items. when a client sends a GET request to /api/TodoItems, this route handler is executed. it responds with status code 200 and the entire todoItems array in json format. this allows clients to retrieve the list of all todo items currently stored on the server.
app.get('/api/TodoItems', (req, res) => {//client asks for all todos-> express sends the whole array back to json
  res.status(200).json(todoItems);
});
// route 3: get one todo items by id
app.get('/api/TodoItems/:id', (req, res) => {// :id means this is a route parameter if the url is /api/TodoItems/2 then req.params.id s "2" as a string
  const id = Number(req.params.id); // converts the route paramater from string to number because the todoItemId valuse in the array are numbers, so comparision works better
  const foundItem = todoItems.find((item) => item.todoItemId === id);// it searchs the array for the first item whose todoItemId matches the URL id

  res.status(200).json(foundItem);
});
// route 4 create a new todo item that handels a POST request to /api/TodoItem. a POST request is used to create a new resource
app.post('/api/TodoItems', (req, res) => {
  const newTodoItem = {// this builds a new object using data sent from the client. 
    todoItemId:req.body.todoItemId,
    name: req.body.name,
    priority: req.body.priority,
    completed: req.body.completed
  };

  todoItems.push(newTodoItem);
  res.status(201).json(newTodoItem);
});

app.delete('/api/TodoItems/:id', (req, res) => {
  const id = Number(req.params.id);
  const itemIndex = todoItems.findIndex((item) => item.todoItemId === id);//find()returns the object and findIndex() returns the position number
  const deletedItem = todoItems.splice(itemIndex, 1)[0];// important line whate splice(itemIndex, 1) means start at itemIndex and remove 1 item splice() returns an array of removed items to let [0] grab the actuall deleted object

  res.status(200).json(deletedItem);// sends the deleted item back to the client. that matches contract. 
});

module.exports = app; // exports the express app so another file can import it that is how server/index.js can do require(`./app)
// and start listening 
/*Big-picture logical flow

When the server starts:

Node loads app.js

Express app is created

middleware is attached

routes are registered

app is exported

index.js imports it and starts listening on port 8484

When a request comes in:

request reaches Express

middleware runs first

Express checks the method and path

matching route handler runs

response is sent back as JSON*/
