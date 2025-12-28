import express from "express";
import ApiRoutes from "./routes/api.ts";
import errorMiddleware from "./middlewares/error.middleware.ts";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

const port = process.env.PORT;

app.get("/", (req, res) => {
  res.json({ message: "hello world" });
});

app.use("/api", ApiRoutes);

// Error middleware
app.use(errorMiddleware);

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
