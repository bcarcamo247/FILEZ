import express from "express";
import foldersRouter from "#api/folders";
import filesRouter from "#api/files";

const app = express();
export default app;

app.use(express.json());
console.log(foldersRouter);
app.use("/folders", foldersRouter);
app.use("/files", filesRouter);

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Internal Server Error" });
});