import { title } from "process";
import { pool } from "../../config/db";
import { IEvents } from "./events.interface";

const create_events = async (payload: IEvents) => {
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
    [title, description, category, date, location, total_seats, price]
  );

  return result.rows[0];
};

const get_events = async (search: string) => {
  let sql = ` 
    SELECT * FROM events 
    `;
  let params: any[] = [];
  if (search) {
    sql = ` 
    SELECT * FROM events  WHERE title ILIKE $1 OR description ILIKE $1
    `;
    params = [`%${search} %`];
  }
 
    const result = await pool.query(sql, params);
    return result.rows;
  
};

const update_events = async(id:string, payload : Partial<IEvents>) =>{
  payload

  const result = await pool.query(

    `
    UPDATE events 
    SET title =  COLESECE ($1, title), description, category, date, location, total_seats, price
    `
  )
}

export const events_services = { create_events, get_events };
