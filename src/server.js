import "dotenv/config";
import express from "express";
import cors from "cors";
import morgan from "morgan";
import { connectDB } from "./db.js";
import productRoutes from "./routes/ProductRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

app.use("/api/products", productRoutes);

app.get("/", (_req, res) => res.send("API ok"));

const port = process.env.PORT || 3000;

connectDB()
  .then(() => app.listen(port, () => console.log(`listening on ${port}`)))
  .catch(err => {
    console.error("DB connection failed", err);
    process.exit(1);
  });
