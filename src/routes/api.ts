import { Router } from "express";
import type { Request, Response, NextFunction } from "express";
import AuthController from "../controllers/auth.controller.ts";
import AuthService from "../services/auth.service.ts";

const router: Router = Router();

const authService = new AuthService();
const authController = new AuthController(authService);

router.post(
  "/auth/register",
  (req: Request, res: Response, next: NextFunction) =>
    authController.register(req, res, next),
);

export default router;
