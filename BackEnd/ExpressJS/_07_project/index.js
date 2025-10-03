import express from "express";
import bodyParser from "body-parser";
import { dirname } from "path";
import { fileURLToPath } from "url";

const app = express();
const PORT = 3000;
let userName = "";
const __dirname = dirname(fileURLToPath(import.meta.url));

app.use(bodyParser.urlencoded({extended: true}));

function user(req, res, next){
    console.log(req.body);
    userName = req.body["firstName"] + " " + req.body["lastName"];
    next();
}


app.get("/", (req, res) => {
    res.sendFile(__dirname + "/public/index.html");
})

app.post("/submit", user,(req, res) => {
    res.send("<h1>Your name is </h1>" + userName);
});

app.listen(PORT, () =>{
    console.log(`Server is running on http://localhost:${PORT}`);
});