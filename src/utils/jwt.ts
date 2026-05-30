import jwt from "jsonwebtoken";
import { env } from "../config/env";

export const generateAccessToken = async (payload: object) => {
  return jwt.sign(payload, env.jwtAccessSecret, {
    expiresIn: "15m",
  });
};

export const generateRefreshToken = async (payload: object) => {
  return jwt.sign(payload, env.jwtRefreshSecret, {
    expiresIn: "7d",
  });
};
