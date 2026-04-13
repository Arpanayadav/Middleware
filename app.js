const express = require("express");
const app= express();
const ExpressError = require("./ExpressError");


const checkToken = (req,res,next) => {
    let {token} = req.query;
    if (token === "giveaccess") {
        next();
    }
  throw new ExpressError(401,"ACCESS DENIED!");
};


app.get("/api",checkToken, (req,res) => {
    res.send("data");
});

app.get("/",(req,res) => {
    res.send("Hi,I'm root");
});

app.get("/random",(req,res) => {
    res.send("This is a randome page");
});

app.get("/admin",(req,res) => {
    throw new ExpressError(403,"Access to admin is Forbidden");
});

app.get("/err",(req,res) => {
    abcd = abcd;
});
 
app.use((err,req,res,next) => {
    let {status = 500, message} = err;
    res.status(status).send(message);
});

app.listen(8080, ()=>{
    console.log("server listing on port 8080");
});