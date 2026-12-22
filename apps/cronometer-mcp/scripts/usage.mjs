// Prints usage for the last 30 days: node scripts/usage.mjs
// Uses CLOUDFLARE_API_TOKEN (Account Analytics: Read) or the wrangler login.
import { execFileSync } from "node:child_process";

const wrangler = (...args) =>
  execFileSync("npx", ["wrangler", ...args], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] });

const token = process.env.CLOUDFLARE_API_TOKEN ?? wrangler("auth", "token").trim().split("\n").pop().trim();
const account =
  process.env.CLOUDFLARE_ACCOUNT_ID ?? wrangler("whoami").match(/\b[0-9a-f]{32}\b/)?.[0];
if (!account) throw new Error("No Cloudflare account found. Run: npx wrangler login");

const since = "timestamp > NOW() - INTERVAL '30' DAY";
const reports = {
  "Per day": `SELECT toDate(timestamp) AS day, COUNT(DISTINCT index1) AS users, SUM(_sample_interval) AS events FROM cronometer_usage WHERE ${since} GROUP BY day ORDER BY day DESC`,
  "Sign-ins": `SELECT blob3 AS status, blob2 AS assistant, SUM(_sample_interval) AS count FROM cronometer_usage WHERE ${since} AND blob1 = 'sign_in' GROUP BY status, assistant ORDER BY count DESC`,
  Tools: `SELECT blob3 AS tool, blob4 AS outcome, COUNT(DISTINCT index1) AS users, SUM(_sample_interval) AS calls FROM cronometer_usage WHERE ${since} AND blob1 = 'tool_call' GROUP BY tool, outcome ORDER BY calls DESC`,
};

for (const [title, query] of Object.entries(reports)) {
  const response = await fetch(
    `https://api.cloudflare.com/client/v4/accounts/${account}/analytics_engine/sql`,
    { method: "POST", headers: { Authorization: `Bearer ${token}` }, body: query },
  );
  const body = await response.text();
  if (!response.ok) throw new Error(`${title}: HTTP ${response.status} ${body.slice(0, 300)}`);
  console.log(`\n${title}`);
  console.table(JSON.parse(body).data);
}
