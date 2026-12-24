const express = require("express")
require("dotenv").config();
const cors = require("cors");
const cookieParser = require("cookie-parser");
const dns = require("dns");

const connectDB = require("./config/db");
const mainRouter = require("./routes/main/mainRouter")


const app = express();

app.use(cookieParser());

app.use("/", mainRouter)                              //-------------- Main router -----------------//

app.use(
    cors({
        origin: [ "http://localhost:5173", "https://ecommerce-website-kajal-dev.vercel.app" ].filter(Boolean),
        methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
        allowedHeaders: [
            "Content-Type",
            "Authorization",
            "Cache-Control",
            "Expires",
            "Pragma",
        ],
        credentials: true,
    })
);

app.use(express.json());


const port = process.env.PORT || 5000

dns.setServers(["8.8.8.8"]);

const startServer = async () => {
    await connectDB();

    app.listen(port, () => {
        console.log(`Server running on port ${port}`);
    });
};

startServer();