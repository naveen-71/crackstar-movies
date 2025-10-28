import express from "express";
import cors from "cors";
import entryRoutes from "./src/routes/entry";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/entries", entryRoutes);

export default app;
