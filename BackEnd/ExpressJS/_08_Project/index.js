// To see how the final website should work, run "node index.js".
// Make sure you have installed all the dependencies with "npm i".
// The password is ILoveProgramming

import express from "express";
import bodyParser from "body-parser";
import { dirname } from "path";
import { fileURLToPath } from "url";

const app = express();
const port = 3000;
const __dirname = dirname(fileURLToPath(import.meta.url));

app.use(bodyParser.urlencoded({ extended: true }));

// Serve the login page
app.get("/", (req, res) => {
  res.sendFile(__dirname + "/public/index.html");
});

// Authentication middleware (only used for POST /check)
function checkAuth(req, res, next) {
  const password = req.body["password"];
  if (password === "ILoveProgramming") {
    return next(); // allow access
  } else {
    return res.redirect("/"); // wrong password → back to login
  }
}

// Handle login check
app.post("/check", checkAuth, (req, res) => {
  res.sendFile(__dirname + "/public/secret.html");
});

app.listen(port, () => {
  console.log(`✅ App running at http://localhost:${port}`);
});
