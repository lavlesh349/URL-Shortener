const express = require('express');
const { ConnectMongodb } = require('./connection');
const urlRoute = require("./routes/url");
const app = express();
const PORT = 8000;

// connection
ConnectMongodb('mongodb://localhost:27017/URL-Shortener')
    .then(() => console.log("Database connected"))
    .catch((err) => console.log("error occured while connecting", err));

// middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false }));


// routes
app.use('/url', urlRoute);

app.listen(PORT, () => console.log("Server is running at", PORT));