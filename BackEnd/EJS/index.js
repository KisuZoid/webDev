import express from "express";

const app = express();
const port = 3000;

app.get("/", (req, res) => {
    res.render("index.ejs", {
        dayType: "a weekend",
        advice: "It's time to work hard"
    });//render works same as sendfile but sendfile is only for static page, while render is more like dynamic.
});

app.listen(port, () => {
    console.log(`Server is running at port ${port}`);
});