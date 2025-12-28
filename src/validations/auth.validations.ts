import { type } from "arktype";

export const registerSchema = type({
    name: "2 < string <= 100",
    email: "string.email",
    password: "6 <= string.alphanumeric <= 100",
    password_confirmation: "string",
}).narrow((data, ctx) => {
    if (data.password === data.password_confirmation) {
        return true;
    }
    return ctx.reject({
        expected: "Identical to password",
        actual: "",
        path: ["password_confirmation"]
    })
})

export type RegisterSchema = typeof registerSchema.infer