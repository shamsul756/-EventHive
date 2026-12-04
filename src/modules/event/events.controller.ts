import { RequestHandler } from "express";
import { events_services } from "./events.service.js";
// import { events_services } from "./event.service";

const create_events: RequestHandler = async (req, res, next) => {
  try {
    const organizer_id = (req as any).user?.id ?? req.body.organizer_id;

    if (!organizer_id) {
      return res.status(400).send({
        message: "organizer_id is required",
        data: null,
      });
    }

    const result = await events_services.create_events(req.body, organizer_id);
    res.status(201).send({
      message: "Event created successfully",
      data: result,
    });
  } catch (error: unknown) {
    // res.status(500).send({
    //   // CHANGED: proper status code
    //   message:
    //     error instanceof Error ? error.message : "something went wrong!!!!",
    //   data: null,
    // });

    next(error);
  }
};

const get_events: RequestHandler = async (req, res) => {
  try {
    const result = await events_services.get_events(
      req.query.search as string | undefined
    );
    res.status(200).send({
      message: "Events retrieved successfully",
      data: result,
    });
  } catch (error: unknown) {
    res.status(500).send({
      message:
        error instanceof Error ? error.message : "something went wrong!!!!",
      data: null,
    });
  }
};

const update_events: RequestHandler = async (req, res) => {
  try {
    const id = req.params.id;
    const result = await events_services.update_events(id as string, req.body);
    res.status(200).send({
      message: "Event updated successfully",
      data: result,
    });
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : "something went wrong!!!!";
    res.status(message === "Event not found!" ? 404 : 500).send({
      message,
      data: null,
    });
  }
};

const delete_events: RequestHandler = async (req, res) => {
  try {
    const id = req.params.id;
    const result = await events_services.delete_events(id as string);
    res.status(200).send({
      message: "Event deleted successfully",
      data: result,
    });
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : "something went wrong!!!!";
    res.status(message === "Event not found!" ? 404 : 500).send({
      message,
      data: null,
    });
  }
};

export const event_controller = {
  create_events,
  get_events,
  update_events,
  delete_events,
};
