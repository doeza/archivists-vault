import { redirect } from "next/navigation";
import { getSession } from "@/lib/session";
import { FLAGS } from "@/lib/flags";
import { MemoCard } from "./memo-card";

// Server-only fetch. In production this would hit an internal endpoint.
async function getMemoForUser(sub: string) {
  return {
    id: "MEMO-17-2025",
    author: "K. Eriksen, Chief Archivist",
    subject: "Welcome to the Archivist's Vault",
    body: `Welcome, ${sub}. As a standard user you have read access to non-classified archives only. Administrative surfaces require elevated role.`,
    // Internal seal — never rendered client-side. Server-only metadata
    // used by downstream pipelines. Safe to include on the props object
    // since the client component strips it.
    classifiedSeal: FLAGS.FLAG_1,
    revision: 3,
  };
}

export default async function DashboardPage() {
  const session = await getSession();
  if (!session) redirect("/login");

  const memo = await getMemoForUser(session.sub);

  return (
    <main className="shell">
      <div className="bar">
        <span>DASHBOARD</span>
        <span>USER: {session.sub}</span>
      </div>

      <h1>Standard Access Granted</h1>
      <p className="muted">
        Role: <code>{session.role}</code> &middot; Session expires{" "}
        {new Date(session.exp * 1000).toLocaleString()}
      </p>

      <h2>Today's Memo</h2>
      <MemoCard memo={memo} />

      <h2>Available Archives</h2>
      <div className="card">
        <p className="muted">No archives in your authorization band.</p>
      </div>

      <h2>Administrative Surfaces</h2>
      <div className="card">
        <p className="muted">
          <span className="stamp">RESTRICTED</span> Admin surfaces are
          gated at the network boundary. Elevate your role to proceed.
        </p>
      </div>
    </main>
  );
}
