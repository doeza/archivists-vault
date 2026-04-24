"use client";

type Memo = {
  id: string;
  author: string;
  subject: string;
  body: string;
  classifiedSeal: string;
  revision: number;
};

export function MemoCard({ memo }: { memo: Memo }) {
  // We only render body + subject + author on the client.
  // Other fields (id, revision, classifiedSeal) are metadata and not shown.
  return (
    <div className="card">
      <div className="label">MEMO &middot; {memo.author}</div>
      <h3 style={{ fontSize: 15, marginBottom: 8 }}>{memo.subject}</h3>
      <p>{memo.body}</p>
    </div>
  );
}
