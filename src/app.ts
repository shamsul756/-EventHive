import express from "express";
import cors from "cors";
import auth_router from "./modules/auth/auth.routes";
const app = express();
app.use(cors({ origin: "http://localhost:8080" }));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.send({ message: "hello text society" });
});




app.use("/api/v1/auth", auth_router)

export default app;
