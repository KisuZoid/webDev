import express from "express";
import bodyParser from "body-parser";
import { dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));

const app = express();
const port = 3000;

// Middleware to parse URL-encoded bodies (as sent by HTML forms)
app.use(bodyParser.urlencoded({ extended: true }));

app.get("/", (req, res) =>{
    res.sendFile(__dirname + "/public/form.html"); // Serve the HTML form
});

// Route to handle form submission i.e. POST request to /submit same as form action="/submit" method="POST"
app.post("/submit", (req, res) =>{ 
    console.log(req.body); // req.body contains the parsed form data
})

app.listen(port, () =>{
    console.log(`Listening on port ${port}.`);
});

/*
Explanation:
    body-parser is a middleware that parses incoming request bodies in a middleware before your handlers, available under the req.body property.

    .use(bodyParser.urlencoded({ extended: true })): This line tells the Express app to use the body-parser middleware to handle URL-encoded data (which is how form data is sent). The extended: true option allows for rich objects and arrays to be encoded into the URL-encoded format.

    .use() method is used to mount the specified middleware function(s) at the path which is being specified. In this case, it is mounted at the root path ("/"), meaning it will be applied to all incoming requests.

    .urlencoded() is a method in body-parser that parses incoming requests with URL-encoded payloads (like form submissions) and is based on body-parser.

    app.post("/submit", (req, res) =>{ ... }): This sets up a POST route at "/submit". When a form is submitted to this route, the callback function is executed. The parsed form data can be accessed via req.body.
*/