import { connectToDatabase } from "./DB/connection.js";
import { userRouter, noteRouter } from "./module/index.js";
import express from "express";

export const bootStrap = (app, port) => {
  app.use(express.json());
  app.use("/users", userRouter);
  app.use("/notes", noteRouter);

  connectToDatabase();

  app.listen(port, () => console.log(`Example app listening on port ${port}!`));
};
