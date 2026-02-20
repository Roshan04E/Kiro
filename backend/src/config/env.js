import dotenv from "dotenv";
dotenv.config();

const env = {
  DATABASE_URL: process.env.DATABASE_URL,
  PORT: process.env.PORT || 4001,
};

export default env;
