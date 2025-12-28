import AuthService from "../services/auth.service.ts";
import type { Request, Response, NextFunction } from "express";

import { type } from "arktype";
import { registerSchema } from "../validations/auth.validations.ts";

class AuthController {
  private authService: AuthService;

  constructor(authService: AuthService) {
    this.authService = authService;
  }

  async register(
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    const result = registerSchema(req.body);

    try {
      if (result instanceof type.errors) {
        throw result;
      }
      const response = await this.authService.register(result);
      res.json(response);
    } catch (error) {
      // Pass the error to middleware
      next(error);
    }
  }
}

export default AuthController;
