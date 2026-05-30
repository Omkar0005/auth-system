import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { env } from "../config/env";

export const authenticate = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  const token = authHeader.slice(7); // after "Bearer "

  if (!token) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  const secret = env.jwtAccessSecret;

  if (!secret) {
    return res.status(500).json({ error: "Missing JWT secret" });
  }

  try {
    const decoded = jwt.verify(token, secret! as string) as any;

    (req as any).user = decoded;
    next();
  } catch {
    res.status(401).json({ error: "Invalid token" });
  }
};
