import express from "express";
import cors from "cors";
import pruebaRoutes from "./routes/prueba.routes.js";
import tareasRoutes from "./routes/tareas.routes.js";

const app = express();

app.use(cors());

app.use(express.json());

app.use("/",pruebaRoutes)
app.use("/tareas",tareasRoutes)

export default app;