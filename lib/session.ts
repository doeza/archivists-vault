// lib/session.ts
import { cookies } from "next/headers";
import { verify, type Payload } from "./jwt";

export const SESSION_COOKIE = "av_session";

export async function getSession(): Promise<Payload | null> {
  const jar = await cookies();
  const token = jar.get(SESSION_COOKIE)?.value;
  return verify(token);
}
