import express from "express";
import cors from "cors";
const app = express();
app.use(cors({ origin: "http://localhost:8080" }));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.send({ message: "hello text society" });
});

export default app;
