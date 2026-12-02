import app from "./app";
import { pool } from "./config/db";
import config from "./config/env";
import { init_database } from "./config/initDB";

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
