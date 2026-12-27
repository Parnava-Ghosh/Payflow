import express from "express"
import mainRouter from "./routes/index.js"
import userRouter from "./routes/user.js";
import connectToDB from "./config/database.js";
import cors from "cors";
import dotenv from "dotenv";
import accountRouter from "./routes/acount.router.js";

dotenv.config();

const app = express();

app.use(express.json());
app.use(cors()); 
app.use("/api/v1", mainRouter);
app.use("/api/v1", userRouter);
app.use("/api/v1/account", accountRouter);

app.listen(3000, ()=>{
    console.log("Server is running on port 3000");
})

connectToDB();
