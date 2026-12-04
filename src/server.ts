

import app from "./app.js";
import { pool } from "./config/db.js";
import config from "./config/env.js";
import { init_database } from "./config/initDB.js";

const startServer = async () => {
  try {
    const time = await pool.query("SELECT NOW()");
    console.log("database connected successfully!", time.rows[0].now);
    init_database();
    app.listen(config.port, () => {
      console.log(`server is running on port : ${config.port}`);
    });
  } catch (error) {
    console.log("failed to connect server ", error);
  }
};
startServer();
