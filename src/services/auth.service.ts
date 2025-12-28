import type { RegisterSchema } from "../validations/auth.validations.ts";
import * as argon2 from "argon2";

class AuthService {
  async register(result: RegisterSchema) {
    // defined logic here
    return { result };
  }
}

export default AuthService;
