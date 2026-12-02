import { pool } from "./db";

const create_table_query = `   


CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(200) UNIQUE NOT NULL,
    password VARCHAR(250) NOT NULL,
    role VARCHAR(25) NOT NULL
        CHECK (role IN ('attendee', 'organizer'))
        DEFAULT 'attendee',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

  `;

export const init_database = async () => {
  await pool.query(create_table_query);
  console.log("database table created successfully!!!!!!!");
};
