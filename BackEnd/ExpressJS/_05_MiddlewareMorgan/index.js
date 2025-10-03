import express from "express";
import morgan from "morgan";

const app = express();
const PORT = 3000;
app.use(morgan("combined"));

app.get("/", (req, res) => {
  res.send("Hello World");
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

/*
morgan is a middleware for logging HTTP requests in Node.js applications. It provides a simple way to log request details such as method, URL, status code, response time, and more.
using morgan in an Express.js application helps developers monitor and debug their applications by providing insights into incoming requests and their handling.

on other hand, body-parser is a middleware used to parse incoming request bodies in a middleware before your handlers, making the request data available under req.body. It supports various content types, including JSON and URL-encoded data.

app.use(morgan("combined")); sets up morgan to use the "combined" predefined format for logging, which includes detailed information about each request, such as remote address, user agent, and response time.
*/