import { Router } from "express";
import { event_controller } from "./events.controller";

const event_router = Router();

event_router.post("/", event_controller.create_events);

event_router.get("/", event_controller.get_events);
event_router.patch("/:id", event_controller.update_events)

export default event_router;