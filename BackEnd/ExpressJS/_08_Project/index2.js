import express from "express";
import bodyParser from "body-parser";
import { dirname } from "path";
import { fileURLToPath } from "url";

const app = express();
const port = 3000;
const __dirname = dirname(fileURLToPath(import.meta.url));
var permission = false;
app.use(bodyParser.urlencoded({ extended: true }));

//server home page
app.get("/", (req, res) => {
  res.sendFile(__dirname + "/public/index.html");
});

function checkAuth(req, res, next){
  const password = "ILoveProgramming";
  if (password === req.body.password){
    permission = true;
  }else{
    permission = false;
  }
  next();
}



app.post("/check", checkAuth, (req, res) => {
  if (permission){
    res.sendFile(__dirname + "/public/secret.html");
    console.log(req.body.password + "Is success");
  }else{
    res.redirect("/");
    console.log(req.body.password + "Is failed");
  }
})

app.listen(port, () => {
  console.log(`✅ App running at http://localhost:${port}`);
});