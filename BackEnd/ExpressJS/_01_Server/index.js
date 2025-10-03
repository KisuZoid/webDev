import express from "express"; //import express from express module
const app = express(); //create an app(fixed values or const variable) using express object(express()).
const port = 3000; //location of our server, where we going to listen the client side request

// Listen for connections.
app.listen(port, () => {
    console.log(`Server running on port ${port}.`);
}); //this is a method inside express object, listen. --> listen(port[location of our server, where we going to listen the client side request], callback function[this will trigger as soon as our server is set up])

/*
for start server, command: node index.js

hosting the server locally --> local host

Let, Const, Var : 3 ways to declare variables in JavaScript. Let is used to declare variables that can be reassigned later. Const is used to declare variables that cannot be reassigned after their initial assignment. Var is the old way of declaring variables in JavaScript and has function scope, while Let and Const have block scope.

*/