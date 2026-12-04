import { Router } from "express";
import { auth_controller } from "./auth.controller.js";

const auth_router = Router();

auth_router.post("/signup", auth_controller.register);
auth_router.post("/login", auth_controller.login);
export default auth_router;
