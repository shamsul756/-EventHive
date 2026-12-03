import { RequestHandler } from "express";
import { events_services } from "./events.service";

const create_events: RequestHandler = async (req, res) => {
  try {
    const result = await events_services.create_events(req.body);
    res.send({
      message: "Event created successfully",
      data: result,
    });
  } catch (error: unknown) {
    res.send({
      message:
        error instanceof Error ? error.message : "something went wrong!!!!",
      data: error,
    });
  }
};


const get_events: RequestHandler = async (req, res) => {
  try {
    const result = await events_services.get_events(req.query.search as string);
    res.send({
      message: "Events retrieved successfully",
      data: result,
    });
  } catch (error: unknown) {
    res.send({
      message:
        error instanceof Error ? error.message : "something went wrong!!!!",
      data: error,
    });
  }
};
export const event_controller = { create_events, get_events };
