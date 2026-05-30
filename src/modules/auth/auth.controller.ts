import { Request, Response } from "express";
import { registerUser, loginUser, refreshTokens, logout } from "./auth.service";

export const register = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    const user = await registerUser(email, password);

    res.status(201).json({
      message: "User registered successfully",
      user,
    });
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    const { accessToken, refreshToken } = await loginUser(email, password);

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: false, // set true in production with HTTPS
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    res.json({
      accessToken,
    });
  } catch (err: any) {
    res.status(401).json({ error: err.message });
  }
};

export const refresh = async (req: Request, res: Response) => {
  try {
    const token = req.cookies.refreshToken;

    if (!token) {
      throw new Error("No refresh token provided");
    }

    const { accessToken, refreshToken } = await refreshTokens(token);

    // rotate tokens
    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: false,
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    res.json({
      accessToken,
    });
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
};

export const logoutUser = async (req: Request, res: Response) => {
  const token = req.cookies.refreshToken;

  if (token) {
    await logout(token);
  }

  res.clearCookie("refreshToken");// clear cookie on client side

  res.json({ message: "Logged out successfully" });
};
