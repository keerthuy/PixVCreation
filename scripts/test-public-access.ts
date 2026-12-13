/**
 * Public (anon) RLS verification script.
 * Run with: npx tsx scripts/test-public-access.ts
 * Uses ONLY NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY.
 */
import { createClient } from "@supabase/supabase-js";
import * as fs from "node:fs";
import * as path from "node:path";

function loadEnvLocal() {
  const envPath = path.join(process.cwd(), ".env.local");
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, "utf8").split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    const val = trimmed.slice(eq + 1).trim();
    if (!process.env[key]) process.env[key] = val;
  }
}

loadEnvLocal();

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!url || !anonKey) {
  console.error(
    "FAIL: Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local"
  );
  process.exit(1);
}

const supabase = createClient(url, anonKey);

function report(name: string, passed: boolean, detail?: string) {
  console.log(`${passed ? "PASS" : "FAIL"} | ${name}${detail ? ` — ${detail}` : ""}`);
}

async function run() {
  // 1. Can read published projects
  const pubProj = await supabase
    .from("projects")
    .select("id, is_published")
    .eq("is_published", true);
  report("Can read published projects", !pubProj.error, pubProj.error?.message);

  // 2. Cannot read unpublished projects
  const unpubProj = await supabase
    .from("projects")
    .select("id")
    .eq("is_published", false);
  report(
    "Cannot read unpublished projects",
    !unpubProj.error && (unpubProj.data?.length ?? 0) === 0,
    unpubProj.error?.message ?? `rows=${unpubProj.data?.length ?? 0}`
  );

  // 3. Can read showing reviews
  const showRev = await supabase
    .from("reviews")
    .select("id, status")
    .eq("status", "showing");
  report("Can read showing reviews", !showRev.error, showRev.error?.message);

  // 4. Cannot read waiting reviews
  const waitRev = await supabase
    .from("reviews")
    .select("id")
    .eq("status", "waiting");
  report(
    "Cannot read waiting reviews",
    !waitRev.error && (waitRev.data?.length ?? 0) === 0,
    waitRev.error?.message ?? `rows=${waitRev.data?.length ?? 0}`
  );

  // 5. Can insert an inquiry with status = 'new'
  const insInq = await supabase.from("inquiries").insert([
    {
      name: "RLS Test",
      phone: "+94760000000",
      message: "Automated anon RLS test",
      status: "new",
    },
  ]);
  report("Can insert inquiry (status='new')", !insInq.error, insInq.error?.message);

  // 6. Cannot read inquiries
  const readInq = await supabase.from("inquiries").select("id").limit(1);
  report(
    "Cannot read inquiries",
    Boolean(readInq.error) || (readInq.data?.length ?? 0) === 0,
    readInq.error?.message ?? `rows=${readInq.data?.length ?? 0}`
  );

  // 7. Cannot read bookings
  const readBook = await supabase.from("bookings").select("id").limit(1);
  report(
    "Cannot read bookings",
    Boolean(readBook.error) || (readBook.data?.length ?? 0) === 0,
    readBook.error?.message ?? `rows=${readBook.data?.length ?? 0}`
  );

  // 8. Cannot update or delete anything
  const updProj = await supabase
    .from("projects")
    .update({ title: "hacked" })
    .eq("is_published", true);
  const delProj = await supabase
    .from("projects")
    .delete()
    .eq("is_published", true);
  report(
    "Cannot update or delete projects",
    (Boolean(updProj.error) || !updProj.data) &&
      (Boolean(delProj.error) || !delProj.data)
  );
}

run().catch((err) => {
  console.error("Test runner error:", err);
  process.exit(1);
});
