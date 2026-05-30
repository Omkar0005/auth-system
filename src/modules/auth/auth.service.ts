import { prisma } from "../../config/prisma";
import { hashPassword, comparePassword } from "../../utils/hash";
import { generateAccessToken, generateRefreshToken } from "../../utils/jwt";
import jwt from "jsonwebtoken";
import { env } from "../../config/env";

export const registerUser = async (email: string, password: string) => {
  const existingUser = await prisma.user.findUnique({
    where: { email },
  });

  if (existingUser) {
    throw new Error("User already exists");
  }

  const hashedPassword = await hashPassword(password);

  const user = await prisma.user.create({
    data: {
      email,
      password: hashedPassword,
      userRoles: {
        create: {
          role: {
            connect: { name: "USER" },
          },
        },
      },
    },
  });

  return user;
};

export const loginUser = async (email: string, password: string) => {
  const user = await prisma.user.findUnique({
    where: { email },
  });

  if (!user) {
    throw new Error("Invalid credentials");
  }

  const isValid = await comparePassword(password, user.password);

  if (!isValid) {
    throw new Error("Invalid credentials");
  }

  const accessToken = await generateAccessToken({ userId: user.id });
  const refreshToken = await generateRefreshToken({ userId: user.id });

  //store refresh token in database
  await prisma.refreshToken.create({
    data: {
      token: refreshToken,
      userId: user.id,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
    },
  });

  return {
    accessToken,
    refreshToken,
  };
};

export const refreshTokens = async (token: string) => {
  //1. check if token exists in database
  const existingToken = await prisma.refreshToken.findUnique({
    where: { token },
  });

  if (!existingToken) {
    // Token not found = possible reuse attack
    // Revoke all user sessions

    const decoded: any = await jwt.verify(token, env.jwtRefreshSecret);
    await prisma.refreshToken.deleteMany({
      where: { userId: decoded.userId },
    });

    throw new Error("Token reuse detected. All sessions revoked.");
  }

  //2. Verify token
  let decoded: any;
  try {
    decoded = await jwt.verify(token, env.jwtRefreshSecret);
  } catch {
    throw new Error("Invalid refresh token");
  }

  //3. delete old token(rotation)
  await prisma.refreshToken.delete({
    where: { token },
  });

  //4. Generate new Tokens
  const accessToken = await generateAccessToken({ userId: decoded.userId });
  const newRefreshToken = await generateRefreshToken({
    userId: decoded.userId,
  });

  //5. Store new refresh token
  await prisma.refreshToken.create({
    data: {
      token: await newRefreshToken,
      userId: decoded.userId,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    },
  });

  return {
    accessToken,
    refreshToken: newRefreshToken,
  };
};

export const logout = async (token: string) => {
  await prisma.refreshToken.deleteMany({
    where: { token },
  });
};
