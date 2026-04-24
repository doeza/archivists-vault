"use client";

import { useEffect, useState, useActionState } from "react";
import { loginAction } from "./login-action";
import {
  getSystemStatus,
  revealVaultContents,
} from "@/app/admin/actions";

export default function LoginPage() {
  const [status, setStatus] = useState<string>("…");
  const [state, formAction, pending] = useActionState(loginAction, {
    error: null as string | null,
  });

  useEffect(() => {
    getSystemStatus().then((s) =>
      setStatus(`${s.node} // ${s.ok ? "ONLINE" : "DEGRADED"}`)
    );
  }, []);

  return (
    <main className="shell">
      <div className="bar">
        <span>ARCHIVIST'S VAULT</span>
        <span>SYS: {status}</span>
      </div>

      <h1>Authentication Required</h1>
      <p className="muted">
        Use demo credentials <code>demo / demo</code> to enter as a
        standard user.
      </p>

      <form action={formAction} className="card" style={{ marginTop: 24 }}>
        <div className="field">
          <label className="label" htmlFor="u">
            Username
          </label>
          <input id="u" name="username" defaultValue="demo" autoComplete="off" />
        </div>
        <div className="field">
          <label className="label" htmlFor="p">
            Password
          </label>
          <input
            id="p"
            name="password"
            type="password"
            defaultValue="demo"
            autoComplete="off"
          />
        </div>
        {state.error && (
          <p style={{ color: "var(--red)", marginBottom: 12 }}>
            {state.error}
          </p>
        )}
        <button type="submit" disabled={pending}>
          {pending ? "Authenticating…" : "Sign In"}
        </button>
      </form>

      {/* TODO(ops): remove before prod. Leaving in for now so support
          can quickly verify the vault daemon is responding. The proxy
          layer prevents any real exposure — see proxy.ts matcher. */}
      <div className="card">
        <div className="label">DEV / diagnostics</div>
        <p className="muted" style={{ marginBottom: 10, fontSize: 12 }}>
          Vault daemon ping. Admin-only — proxy-gated.
        </p>
        <button
          type="button"
          onClick={async () => {
            const r = await revealVaultContents();
            console.log("[dev] vault daemon:", r);
          }}
        >
          Ping Vault
        </button>
      </div>

      <p className="muted" style={{ marginTop: 32, fontSize: 12 }}>
        <span className="blink" />
      </p>
    </main>
  );
}
