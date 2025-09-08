//testing using postman
import express from "express";
const app = express();
const port = 3000;

app.get("/", (req, res) => {
    res.send("Home page");
});

app.post("/register", (req, res) => {
    res.sendStatus(201);
});

app.put("/user/kisu", (req, res) => {
    res.sendStatus(200);
});

app.patch("/user/kisu", (req, res) => {
    res.sendStatus(200);
});

app.delete("/user/kisu", (req, res) => {
    res.sendStatus(200);
});

app.listen(port, () => {
    console.log(`Server is running at port ${port}.`);
});