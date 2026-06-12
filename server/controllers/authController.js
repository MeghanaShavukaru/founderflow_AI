import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { z } from "zod";
import { asyncHandler } from "../utils/asyncHandler.js";
import { createUser, findUserByEmail } from "../services/repository.js";

const authSchema = z.object({
  name: z.string().min(2).optional(),
  email: z.string().email(),
  password: z.string().min(6)
});

function tokenFor(user) {
  return jwt.sign({ sub: user.id, email: user.email }, process.env.JWT_SECRET || "dev-secret", {
    expiresIn: "7d"
  });
}

export const register = asyncHandler(async (req, res) => {
  const input = authSchema.required({ name: true }).parse(req.body);
  const existing = await findUserByEmail(input.email);

  if (existing) {
    return res.status(409).json({ message: "Email already registered" });
  }

  const passwordHash = await bcrypt.hash(input.password, 10);
  const user = await createUser({ name: input.name, email: input.email, passwordHash });

  res.status(201).json({
    token: tokenFor(user),
    user: { id: user.id, name: user.name, email: user.email }
  });
});

export const login = asyncHandler(async (req, res) => {
  const input = authSchema.omit({ name: true }).parse(req.body);
  const user = await findUserByEmail(input.email);

  if (!user || !(await bcrypt.compare(input.password, user.passwordHash))) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  res.json({
    token: tokenFor(user),
    user: { id: user.id, name: user.name, email: user.email }
  });
});

export const me = asyncHandler(async (req, res) => {
  res.json({ user: { id: req.user.id, name: req.user.name, email: req.user.email } });
});
