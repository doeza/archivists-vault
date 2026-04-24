"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { sign } from "@/lib/jwt";
import { SESSION_COOKIE } from "@/lib/session";

type LoginState = { error: string | null };

export async function loginAction(
  _prev: LoginState,
  formData: FormData
): Promise<LoginState> {
  const username = String(formData.get("username") ?? "");
  const password = String(formData.get("password") ?? "");

  // The demo fixture user. Real deployments pull from LDAP.
  if (username !== "demo" || password !== "demo") {
    return { error: "Invalid credentials." };
  }

  const token = sign({ sub: username, role: "user" });
  const jar = await cookies();
  jar.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
  });

  redirect("/dashboard");
}
