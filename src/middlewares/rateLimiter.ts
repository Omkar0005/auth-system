import rateLimit, { type RateLimitRequestHandler } from "express-rate-limit";

export const authLimiter: RateLimitRequestHandler = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  message: "Too many requests, Try again later",
});
