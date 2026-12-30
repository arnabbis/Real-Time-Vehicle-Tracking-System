const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const {connectMongodb} = require("./config/db");
const mainRoute = require("../src/route");
const app = express();
require("dotenv").config()
const PORT = 3500 || process.env.PORT;
const corsOptions = {
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true
};

app.use(express.json());
app.use(helmet())
app.use(cors(corsOptions));
app.use("/api",mainRoute);
async function startServer() {
    try{
        connectMongodb();
        app.listen(PORT,()=>{
            console.log(`Server running on port ${PORT}`);
        })
    }catch(err){
        console.log("Failed to start server:", error.message);
        process.exit(1);
    }
}

startServer();

