import express from "express";
const app = express();
const port = 3000;

app.get("/", (req, res) =>{
    // console.log(req);

    console.log(req.rawHeaders); //The raw request/response headers list exactly as they were received.
    res.send("Hello, World");
});

app.listen(port, () => {
    console.log(`Server is running at port ${port}.`);
});

/*
app.get()
    This defines a route in Express.
    get means it will respond to HTTP GET requests (like when you type a URL in a browser).

Syntax:
    app.get(path, callback)


"/"
    This is the path/endpoint for the request.
    "/" means the root URL (e.g., http://localhost:3000/).
        You can also define other routes like "/about" or "/users".

(req, res)
    These are objects passed by Express:
        req → request object (contains info about the request: URL, query params, headers, etc.)
        res → response object (used to send back a response to the client).

res.send("Hello, World")
    Sends "Hello, World" as the HTTP response to the client.
    This will display Hello, World in the browser when you visit http://localhost:3000/.

console.log(req);
    This prints the entire request object in the terminal/console.
    The request object (req) contains:
        req.url → The URL requested ("/" in this case).
        req.method → HTTP method (GET here).
        req.headers → Browser/client info (User-Agent, Host, etc.).
        req.query → Query parameters (?name=Kisu).
        req.body → Data sent in POST/PUT requests (empty for GET).
    in simple words: terminal will show all details about their request (IP, browser, URL, etc.).

        Use req.headers → for normal coding (easier to work with).
        Use req.rawHeaders → if you need the exact header order and formatting (for debugging, security, or custom parsing).
*/