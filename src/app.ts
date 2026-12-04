import express from "express";
import cors from "cors";
import auth_router from "./modules/auth/auth.routes.js";
import event_router from "./modules/event/events.routes.js";
import error_handler from "./middleware/error.middleware.js";

const app = express();
app.use(cors({ origin: "http://localhost:8080" }));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.send({ message: "hello text society" });
});

app.use("/api/v1/auth", auth_router);
app.use("/api/v1/events", event_router);
app.use((req, res, next) => {
  const error = new Error(`Not found - ${req.originalUrl}`);
  (error as any).statusCode = 404;
  next(error);
});
app.use(error_handler);

export default app;
