import express from "express";
import { bootStrap } from "./src/app.controller.js";
import { userRouter, noteRouter } from "./src/module/index.js";
import { PORT } from "./src/config/process.js";

const app = express();
bootStrap(app, PORT);

app.use("/users", userRouter);
app.use("/notes", noteRouter);

app.get("/", (req, res) => res.send("Hello World!"));
