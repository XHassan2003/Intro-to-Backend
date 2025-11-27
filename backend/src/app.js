import express from 'express';

const app = express();

app.use(express.json());

// routes import
import userRouter from "./routes/user.route.js";

// rotes declaration
app.use("/api/users", userRouter);

export default app;