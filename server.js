const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");
const dns = require("dns");

dns.setServers(["8.8.8.8", "1.1.1.1"]);

const app = express();

app.use(cors());
app.use(bodyParser.json());

mongoose
    .connect(
        "mongodb+srv://yogaraj:Yogaraj12345@cluster0.e2afjxi.mongodb.net/labdb?retryWrites=true&w=majority&appName=Cluster0"
    )
    .then(() => console.log("MongoDB Atlas Connected"))
    .catch((err) => console.log("MongoDB Connection Error:", err));

const itemRoutes = require("./routes/itemRoutes");

app.use("/api/items", itemRoutes);

app.listen(5000, () => {
    console.log("Server running on port 5000");
});