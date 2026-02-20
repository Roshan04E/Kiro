import env from "./config/env.js";
import express from "express";
import appRouter from "./route/auth.route.js";
import messageRouter from "./route/message.route.js";

const app = express();

app.use("/api/auth", appRouter);
app.use("/api/message", messageRouter);

app.listen(env.PORT, () => {
  console.log("Server is running on:", env.PORT);
});
