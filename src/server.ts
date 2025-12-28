import express from "express";
import "dotenv/config";

const app = express();

const port = process.env.PORT;

app.get("/", (req, res) => {
  res.json({ message: "hello world" });
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
