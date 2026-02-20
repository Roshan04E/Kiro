import env from "./config/env.js";
import express from "express";
import appRouter from "./route/auth.route.js";
import messageRouter from "./route/message.route.js";
import path from "path";

const app = express();
const __dirname = path.resolve();
app.use("/api/auth", appRouter);
app.use("/api/message", messageRouter);

if (env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "../frontend/dist")));
  app.get("*path", (_, res) => {
    res.sendFile(path.join(__dirname, "../frontend/dist/index.html"));
  });
}

app.listen(env.PORT, () => {
  console.log("Server is running on:", env.PORT);
});
