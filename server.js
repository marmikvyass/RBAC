import dbConnect from "./config/database.config.js";
import dotenv from "dotenv"
import cors from "cors"
import express from "express";
import userRouter from "./routes/user.routes.js";
import permisisonRouter from "./routes/permission.routes.js";

const app = express()
app.use(express.json())
app.use(cors())
dotenv.config()
const PORT = process.env.PORT || 2212
dbConnect()

app.use("/users", userRouter)
app.use("/permission", permisisonRouter)

app.listen(PORT)
