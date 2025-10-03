import { log } from "console";
import express from "express";
const app = express();
const PORT = 3000;

// custom middleware function
function logger(req, res, next) {
    console.log(`request method: ${req.method}, request url: ${req.url} - timestamp: ${new Date().toISOString()}`);
    next(); // call next middleware in chain
};
app.use(logger);

app.get('/', (req, res) => {
    res.send('Hello World!');
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});



/*
format of middleware:

function <middlewareName>(req, res, next) {
    // do something
    next(); // call next middleware in chain
}

or 

app.use((req, res, next) =>{
    // do something
    next(); // call next middleware in chain
});



example custom middleware:
function myLogger(req, res, next) {
    console.log('LOGGED');
    next();
    }

or
    
app.use(function myLogger(req, res, next) {
    console.log('LOGGED');
    next();
}); 
        
print: LOGGED in console for every request
    
    explanation of parameters:
    req - request object
    res - response object
    next - function to call next middleware in chain 

    --> main difference is that in app.use you don't need to name the function
    but if you want to reuse it, you should name it. 
    for example:
        app.use(myLogger);
                // middleware will be called for every request
    or 
        app.get('/', myLogger, (req, res) => {
            res.send('Hello World!');
        });
                // middleware will be called only for this route
    or 
        app.post('/user', myLogger, (req, res) => {
            res.send('User created!');
        });
                // middleware will be called only for this route

    */