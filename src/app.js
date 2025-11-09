const express = require("express");
const app = express();

// the callback in this is known as request handler
app.use("/test", (req, res) => {
    res.send("Hello from server");
});

app.listen(3000, () => {
    console.log("Server is running on port 3000");
});