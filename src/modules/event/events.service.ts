

import { pool } from "../../config/db.js";
import { IEvents } from "./events.interface.js";

const create_events = async (
  payload: IEvents,
  organizer_id: number | string
) => {
  const { title, description, category, date, location, total_seats, price } =
    payload;

  const result = await pool.query(
    `
    INSERT INTO events (
      title,
      description,
      category,
      date,
      location,
      total_seats,
      available_seats,
      price,
      organizer_id
    )
    VALUES ($1, $2, $3, $4, $5, $6, $6, $7, $8)
    RETURNING *
    `,

    [
      title,
      description,
      category,
      date,
      location,
      total_seats,
      price,
      organizer_id,
    ]
  );

  return result.rows[0];
};

const get_events = async (search?: string) => {
  let sql = `SELECT * FROM events`;
  let params: any[] = [];

  if (search) {
    sql = `SELECT * FROM events WHERE title ILIKE $1 OR description ILIKE $1`;
    params = [`%${search}%`];
  }

  const result = await pool.query(sql, params);
  return result.rows;
};

const update_events = async (id: string, payload: Partial<IEvents>) => {
  const { title, description, category, date, location, total_seats, price } =
    payload;

  const result = await pool.query(
    `
      UPDATE events
      SET
        title       = COALESCE($1, title),
        description = COALESCE($2, description),
        category    = COALESCE($3, category),
        date        = COALESCE($4, date),
        location    = COALESCE($5, location),
        total_seats = COALESCE($6, total_seats),
        price       = COALESCE($7, price)
      WHERE id = $8
      RETURNING *;
    `,
    [title, description, category, date, location, total_seats, price, id]
  );

  if (result.rowCount === 0) {
    throw new Error("Event not found!");
  }

  return result.rows[0];
};

const delete_events = async (id: string) => {
  const result = await pool.query(
    `
    DELETE FROM events WHERE id = $1
    `,
    [id]
  );
  return result.rows;
};
export const events_services = {
  create_events,
  get_events,
  update_events,
  delete_events
};
