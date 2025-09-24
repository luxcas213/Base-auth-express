import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { authorize,authenticate } from "./middleware/middleware.js";
import authrouter from "./routes/auth.routes.js";
import { ROLES } from "@prisma/client"



dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());


app.use("/auth", authrouter);



const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor corriendo en http://localhost:${PORT}`));

