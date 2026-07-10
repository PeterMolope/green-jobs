// lib/tokens.ts
import { prisma } from "@/lib/prisma"; // Your Prisma client instance
import crypto from "crypto";

export const generateVerificationToken = async (email: string) => {
  const token = crypto.randomBytes(32).toString("hex");
  const expires = new Date(new Date().getTime() + 3600 * 1000); // 1 hour expiration

  // Delete existing token if there is one
  const existingToken = await prisma.verificationToken.findFirst({
    where: { identifier: email }
  });

  if (existingToken) {
    await prisma.verificationToken.deleteMany({
      where: { identifier: email }
    });
  }

  const verificationToken = await prisma.verificationToken.create({
    data: {
      identifier: email,
      token,
      expires,
    }
  });

  return verificationToken;
};