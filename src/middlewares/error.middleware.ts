import type { Request, Response, NextFunction } from "express";
import { type } from "arktype";

const errorMiddleware = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  // Handle Arktype validation errors
  if (err instanceof type.errors) {
    const formattedErrors = [...err].map((error) => ({
      field: error.path.join(".") || "body",
      message: error.message,
    }));

    return res.status(400).json({
      message: "Validation failed",
      errors: formattedErrors,
    });
  }

  // Handle other errors
  console.error("Unhandled error:", err);
  return res.status(500).json({
    message: "Internal server error",
  });
};

export default errorMiddleware;
