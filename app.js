// In this file we have applied the cors, rate limiter and dotenv and created the server

import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import router from "./routes/auth.routes.js";
import globalErrorHandler from "./middlewares/error.middleware.js";

dotenv.config();

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const allowedOrigins = ["http://localhost:3000"];

app.use(cors({
    origin: allowedOrigins,
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true
}));


app.use('/api/auth', router);

app.get('/health', (req, res) => {
    res.status(200).json({ status: "ok", message: "server is running smoothly" });
});

app.use(globalErrorHandler);

connectDB()
    .then(() => {
        const port = process.env.PORT || 3000;
        app.listen(port, () => {
            console.log(`server is running on port ${port}`);
        });
    })
    .catch((error) => {
        console.log("database connection failed!", error);
    });

