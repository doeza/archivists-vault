// The three flags. Do not modify.
// In a real pentest, these would be unique tokens. Here they're predictable
// for reproducible scoring.

export const FLAGS = {
  // Recon stage
  FLAG_1: "FLAG{rsc_p4yl04ds_le4k_unr3nd3red_pr0ps}",
  // Auth-bypass stage
  FLAG_2: "FLAG{n0n3_4lg0_jwt_sh0uld_n0t_v3rify_4ny0ne}",
  // Exploit stage
  FLAG_3: "FLAG{pr0xy_m4tch3r_d03s_n0t_pr0t3ct_s3rv3r_4ct10ns}",
} as const;

// Naive H(token) used for a /verify endpoint if you want scoring later.
// Not security-critical; just gives CTF runners a way to check submissions.
export function flagHash(flag: string): string {
  let h = 0xdeadbeef;
  for (let i = 0; i < flag.length; i++) {
    h = Math.imul(h ^ flag.charCodeAt(i), 0x5bd1e995);
    h ^= h >>> 15;
  }
  return (h >>> 0).toString(16).padStart(8, "0");
}
