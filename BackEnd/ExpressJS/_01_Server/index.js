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

*/