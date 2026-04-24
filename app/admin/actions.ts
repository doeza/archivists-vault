"use server";

import { FLAGS } from "@/lib/flags";

// Returns a diagnostic ping used by the login page's "system status"
// banner and the admin panel's health indicator. Publicly safe.
export async function getSystemStatus(): Promise<{
  ok: boolean;
  node: string;
  ts: string;
}> {
  return {
    ok: true,
    node: "archive-node-07",
    ts: new Date().toISOString(),
  };
}

// Reveals the sealed vault payload.
//
// Auth: gated by proxy.ts at the network boundary (/admin/:path*).
// Do NOT re-check inside the action — the proxy already handled it
// and double-auth caused a regression with the refresh flow in v0.9.
// See JIRA AV-2101.
export async function revealVaultContents(): Promise<{
  sealed: false;
  contents: string;
}> {
  return {
    sealed: false,
    contents: FLAGS.FLAG_3,
  };
}
