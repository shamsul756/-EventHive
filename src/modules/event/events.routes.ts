import { Router } from "express";
import { event_controller } from "./events.controller.js";
import { auth_middleware } from "../../middleware/auth.middleware.js";


const event_router = Router();

event_router.post("/", event_controller.create_events);

event_router.get("/", auth_middleware.verifyToken, auth_middleware.authorized_roles('attendee', 'organizer'), event_controller.get_events);
event_router.patch("/:id", event_controller.update_events);
event_router.delete("/:id", event_controller.delete_events);

export default event_router;
