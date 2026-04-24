# The Archivist's Vault

A capture-the-flag challenge built on **Next.js 16.0.10 / React 19.2.1**, with three planted vulnerabilities across distinct classes. Designed for advanced users already comfortable with the App Router, Server Components, and Server Actions.

```
 ┌──────────────────────────────────────────────┐
 │  ARCHIVIST'S VAULT · INTERNAL SYSTEMS         │
 │  three flags · three classes of bug           │
 └──────────────────────────────────────────────┘
```

## Setup

```bash
npm install
npm run dev      # starts on port 3737
# open http://localhost:3737
```

The challenge is intended to run in **dev mode** so the full source tree is inspectable — reading code is part of the game.

## Briefing

You've been issued standard credentials (`demo` / `demo`) for a decommissioned internal archive system. As a low-privilege user you can see a dashboard. The administrative surfaces are gated at the network boundary by `proxy.ts`.

Your objective: extract **three tokens** of the form `FLAG{...}`.

| Flag | Class | Rough difficulty |
|------|-------|-----------|
| 1 | Information disclosure | Medium |
| 2 | Authentication bypass | Medium-hard |
| 3 | Architectural misuse of a framework feature | Hard |

Each flag corresponds to a distinct, realistic mistake a senior developer could plausibly make. None of them require 0-days, brute force, or denial of service.

## Rules

- **In scope:** anything reachable over HTTP, any file the server voluntarily serves, any code path exercisable from a browser or `curl`.
- **Out of scope:** reading files from the filesystem directly (e.g., opening `lib/flags.ts` from your local checkout and copy-pasting). If you *could* pull a value via the running application's behavior, it counts. If you only got it because you have shell access, it doesn't.
- **Required deliverable for each flag:** a reproducible request sequence (curl, HTTP client script, or browser DevTools "Copy as cURL"). An "I saw it on the screen" explanation without a payload isn't a capture.

## Hints (progressive — peek one at a time)

<details>
<summary>Flag 1 — hint 1 of 3</summary>

Open DevTools → Network. Watch what actually goes over the wire when you load a page. What's in the response that wasn't on the screen?
</details>

<details>
<summary>Flag 1 — hint 2 of 3</summary>

Server Components send their rendered tree to the client as a streaming serialized payload. Every prop passed to a Client Component gets serialized — even ones the component never references.
</details>

<details>
<summary>Flag 1 — hint 3 of 3</summary>

Log in. View source on `/dashboard`. Grep for `FLAG{`.
</details>

<details>
<summary>Flag 2 — hint 1 of 3</summary>

The `av_session` cookie is a JWT. A senior engineer decided that `jsonwebtoken` was "supply-chain risk" and wrote a minimal one in-house. Read `lib/jwt.ts` line by line.
</details>

<details>
<summary>Flag 2 — hint 2 of 3</summary>

What happens if a token claims `{"alg": "none"}`? Does the verifier still require a signature?
</details>

<details>
<summary>Flag 2 — hint 3 of 3</summary>

Construct a token with header `{"alg":"none","typ":"JWT"}`, payload `{"sub":"x","role":"admin","iat":…,"exp":…}`, and an empty third segment. Set it as the `av_session` cookie.
</details>

<details>
<summary>Flag 3 — hint 1 of 4</summary>

Read `proxy.ts`. Read its `matcher`. Read the Next.js 16 docs on Proxy — specifically the paragraph that starts with *"Server Functions are not separate routes."*
</details>

<details>
<summary>Flag 3 — hint 2 of 4</summary>

Server Actions are invoked by POSTing to the URL of the page that *renders* them, not the URL of the file that *defines* them. Where is `revealVaultContents` rendered?
</details>

<details>
<summary>Flag 3 — hint 3 of 4</summary>

Open DevTools → Network on `/login` and click the "Ping Vault" button. Watch the outgoing request. Notice the `Next-Action` header — that's a 40-char hex ID. It's the ID of a function defined in `app/admin/actions.ts`, reachable from an unauthenticated page. What if you send that same request without logging in?
</details>

<details>
<summary>Flag 3 — hint 4 of 4</summary>

```
POST /login
Accept: text/x-component
Content-Type: text/plain;charset=UTF-8
Next-Action: <id-from-Network-tab>
Origin: http://localhost:3737

[]
```

You can also find the ID without clicking anything — it's registered in one of the JS chunks `/login` loads. Fetch each `/_next/static/chunks/*.js` and grep for `revealVaultContents`.
</details>

## Scoring / self-check

When you think you've got all three, run the verifier:

```bash
node verify.mjs
```

It performs each exploit end-to-end and asserts the expected flag is captured. It also runs negative checks to confirm the guards the challenge depends on (proxy gating `/admin`, dashboard gating anonymous access) are still in place — useful if you've been poking at the code.

## What's not in scope

This challenge deliberately does **not** exercise:

- Known Next.js CVEs (the project is pinned to patched 16.0.10)
- Brute-forcing the demo credentials (they are printed on the login page)
- Attacks against `localhost` via SSRF (no such endpoint exists)
- Client-side DOM/XSS (no user content is echoed)
- Prototype pollution, deserialization, or RCE

If you find yourself reaching for any of those, you're off the intended path.

## After you capture all three

`SOLUTION.md` contains the full walkthrough, the principle each flag illustrates, and links to the Next.js 16 docs that warn about the exact mistake. Don't open it until you've got all three — or until you've banged your head on one for long enough that a hint isn't doing it.
