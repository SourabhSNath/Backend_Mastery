import prisma from "../db/db.config.ts";
import type { Request, Response } from "express";

class AuthController {
  static async register(req: Request, res: Response) {
    return res.send("Register endpoint");
  }
}
