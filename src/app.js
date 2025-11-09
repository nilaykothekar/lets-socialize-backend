const express = require("express");
const app = express();

// the callback in this is known as request handler

app.get("/user", (req, res) => {
    res.send({
        name: "Nilay",
        age: 27,
    });
});

app.get("/test", (req, res) => {
    res.send("Hello from server");
});

app.get("/", (req, res) => {
    res.send("Base route");
});

app.listen(3000, () => {
    console.log("Server is running on port 3000");
});