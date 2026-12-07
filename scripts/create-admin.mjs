// Usage: node scripts/create-admin.mjs you@example.com
// Creates an Email/Password user in the Firebase project and prints its UID.
// The password is typed at a hidden prompt, never passed on the command line.
import { readFileSync } from "node:fs";
import readline from "node:readline";

const env = Object.fromEntries(
  readFileSync(".env.local", "utf8").split(/\r?\n/).filter((l) => l.includes("=")).map((l) => [l.slice(0, l.indexOf("=")), l.slice(l.indexOf("=") + 1)]),
);
const key = env.NEXT_PUBLIC_FIREBASE_API_KEY;
const email = process.argv[2];
if (!key || !email) {
  console.error("Need NEXT_PUBLIC_FIREBASE_API_KEY in .env.local and an email argument.");
  process.exit(1);
}

const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: true });
rl._writeToOutput = (s) => rl.output.write(s.includes("\n") || s.startsWith("Password") ? s : "*");
rl.question("Password: ", async (password) => {
  rl.close();
  console.log();
  const res = await fetch(`https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=${key}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password, returnSecureToken: false }),
  });
  const body = await res.json();
  if (!res.ok) {
    console.error("Failed:", body.error?.message ?? res.status);
    process.exit(1);
  }
  console.log(`Created ${email}\nUID: ${body.localId}\nNow create Firestore doc admins/${body.localId} (any field) in the console.`);
});
