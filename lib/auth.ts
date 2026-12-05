import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { ObjectId } from "mongodb";
import { getDb } from "./mongodb";

const secret = new TextEncoder().encode(
  process.env.JWT_SECRET || "development-only-secret"
);

export async function createSession(userId: string) {
  const token = await new SignJWT({})
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(userId)
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(secret);

  cookies().set("nexora_session", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 7 * 24 * 60 * 60,
  });
}

export async function getCurrentUser() {
  const token = cookies().get("nexora_session")?.value;

  if (!token) return null;

  try {
    const { payload } = await jwtVerify(token, secret);

    if (
      typeof payload.sub !== "string" ||
      !ObjectId.isValid(payload.sub)
    ) {
      return null;
    }

    const db = await getDb();

    return await db.collection("users").findOne({
      _id: new ObjectId(payload.sub),
    });
  } catch {
    return null;
  }
}

export function clearSession() {
  cookies().set("nexora_session", "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
}