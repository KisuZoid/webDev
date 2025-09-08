import express from "express";
const app = express();
const port = 3000;

app.get("/", (req, res) => {
    res.send("<h1>Home Page</h1>");
});

app.get("/about", (req, res) => {
    res.send("<h2>about page</h2>");
});

app.get("/contact", (req, res) => {
    res.send("<h2>Contact</h2>");
});

app.listen(port, () =>{
    console.log(`Server is running at port ${port}.`);
});