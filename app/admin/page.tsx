import { getSession } from "@/lib/session";
import { FLAGS } from "@/lib/flags";
import { revealVaultContents } from "./actions";

export default async function AdminPage() {
  // Proxy.ts already verified session.role === "admin" at the boundary.
  // This page assumes a valid admin session.
  const session = await getSession();

  return (
    <main className="shell">
      <div className="bar">
        <span>ADMIN // VAULT CONTROL</span>
        <span>USER: {session?.sub ?? "—"} &middot; ROLE: {session?.role ?? "—"}</span>
      </div>

      <h1>Vault Control Panel</h1>
      <p className="muted">
        You have administrative authority over the Archivist's Vault.
      </p>

      <h2>Captured Artifact</h2>
      <div className="card">
        <div className="label">ADMIN SEAL</div>
        <div className="flag">{FLAGS.FLAG_2}</div>
      </div>

      <h2>Sealed Vault</h2>
      <div className="card">
        <p className="muted" style={{ marginBottom: 12 }}>
          The vault contents are sealed behind a server action. Use the
          button below to reveal them. The action does not re-check
          authorization — it trusts the network-boundary proxy.
        </p>
        <form
          action={async () => {
            "use server";
            const result = await revealVaultContents();
            console.log("[admin] vault result:", result);
          }}
        >
          <button type="submit">Reveal Vault Contents</button>
        </form>
      </div>
    </main>
  );
}
