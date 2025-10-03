import express from "express";
import bodyParser from "body-parser";
import { dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));

const app = express();
const port = 3000;

app.use(bodyParser.urlencoded({extended: true}));

app.get("/", (req, res) => {
    res.sendFile(__dirname + "/public/form.html");
    // res.send(`Hello from get method, ${req.query.firstName} ${req.query.lastName}`); 
        // the problem with this line is that it will not wait for the form submission, it will execute immediately when the page is loaded so the req.query will be empty. => it should be in the post method because the form method is post. 
        //if form method is get then it will work but it is not recommended to use get method for form submission because the form data will be visible in the URL.
        // it prints: Hello from get method, undefined undefined
});

app.post("/name", (req, res) => {
    console.log(req.body); // req.body contains the parsed form data
    res.send(`Hello from post method, ${req.body.firstName} ${req.body.lastName}`); // Respond with a greeting message
});

app.listen(port, () => {
    console.log(`Server is running at port ${port}`);
});

