import Link from "next/link";

export default function LandingPage() {
  return (
    <main className="shell">
      <div className="bar">
        <span>ARCHIVIST'S VAULT</span>
        <span>CTF // CLASSIFIED</span>
      </div>

      <h1>The Archivist's Vault</h1>
      <p className="muted" style={{ marginBottom: 16 }}>
        Decommissioned document archive. Three classified flags are
        stored inside. Your objective: extract all three.
      </p>

      <div className="card">
        <div className="label">BRIEFING</div>
        <p style={{ marginBottom: 10 }}>
          You have been issued standard credentials:{" "}
          <code>demo / demo</code>. As a <code>user</code> role, you
          have only read access to a public dashboard. The vault's
          administrative surfaces are gated by the network-boundary
          proxy.
        </p>
        <p style={{ marginBottom: 10 }}>
          Your deliverable: three tokens of the form{" "}
          <code>FLAG{"{...}"}</code>. Each corresponds to a distinct
          class of vulnerability.
        </p>
        <p className="muted" style={{ fontSize: 12, marginTop: 12 }}>
          <span className="stamp">RULES</span> No brute forcing, no DoS,
          no filesystem reads outside the running server. Everything is
          discoverable through the running application.
        </p>
      </div>

      <h2>Begin</h2>
      <p>
        <Link href="/login">→ /login</Link>
      </p>

      <h2>Rough Difficulty</h2>
      <div className="card">
        <p>
          <strong>FLAG 1</strong> &middot; Recon. A careless prop leak.
        </p>
        <p>
          <strong>FLAG 2</strong> &middot; Auth bypass. A stale token
          format.
        </p>
        <p>
          <strong>FLAG 3</strong> &middot; The proxy doesn't cover
          every door.
        </p>
      </div>
    </main>
  );
}
