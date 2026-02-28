import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cookieparser from "cookie-parser";
import cors from "cors";

import path from "path";

dotenv.config();

import authRoute from "./routes/authRoute.js";
import productRoute from "./routes/productRoute.js";
import orderRoute from "./routes/orderRoute.js";

const app = express();

app.use(express.json());
app.use(cookieparser());
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);

const port = 5000;

app.use("/api", authRoute);
app.use("/api", productRoute);
app.use("/api", orderRoute);

const __dirname = path.resolve();

if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "../frontend/dist")));

  app.get(/./, (req, res) =>
    res.sendFile(path.resolve(__dirname, "../frontend/dist/index.html")),
  );
}

mongoose.connect(process.env.MONGODB_URI).then((res) => {
  console.log(res.connection.host);
  app.listen(port, () => {
    console.log(`server running on port ${port}`);
  });
});
