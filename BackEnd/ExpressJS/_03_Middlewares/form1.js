import express from "express";
import { dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const app = express();
const port = 3000;

app.get("/", (req, res) => {
    console.log(__dirname + "/public/form.html"); // provides the absolute path of the file
    res.sendFile(__dirname + "/public/form.html"); //res.sendfile: Transfer the file at the given path i.e. when we access the root route(https://localhost:3000), it will send the form.html file as a response
});

app.listen(port, () =>{
    console.log(`Listening on port ${port}.`);
});

/*
Explanation:
    import { dirname } from "path";: This imports the dirname function from the path module, which is used to get the directory name of a file path.
    
    import { fileURLToPath } from "url";: This imports the fileURLToPath function from the url module, which is used to convert a file URL to a path.
    
    const __dirname = dirname(fileURLToPath(import.meta.url));: This line converts the current module's URL to a file path and then gets its directory name. This is necessary because __dirname is not available in ES modules.
    
    res.sendFile(__dirname + "/public/form.html");: This sends the form.html file located in the public directory as a response to the client when they access the root URL ("/").

*/