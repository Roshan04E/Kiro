import dotenv from "dotenv";
dotenv.config();

const env = {
  DATABASE_URL: process.env.DATABASE_URL,
  PORT: process.env.PORT || 4001,
  NODE_ENV: process.env.NODE_ENV || "development",
};

export default env;
