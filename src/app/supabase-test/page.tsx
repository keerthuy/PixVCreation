// TEMPORARY DIAGNOSTIC PAGE — remove before final production launch
import { getSupabaseClient, getSupabaseConfigError } from "@/lib/supabase";

export const dynamic = "force-dynamic";

export default async function SupabaseTestPage() {
  const configError = getSupabaseConfigError();

  let payload: { ok: boolean; data?: unknown; error?: unknown };

  if (configError) {
    payload = { ok: false, error: configError };
  } else {
    try {
      const supabase = getSupabaseClient();
      const { data, error } = await supabase
        .from("projects")
        .select("*, project_images(*)")
        .eq("is_published", true)
        .order("sort_order", { ascending: true });

      payload = { ok: !error, data, error };
    } catch (err) {
      payload = {
        ok: false,
        error: err instanceof Error ? err.message : String(err),
      };
    }
  }

  return (
    <main className="min-h-screen bg-[#0b0b0c] text-[#ede8df] p-8 font-mono text-sm">
      <h1 className="text-xl text-amber-400 mb-2">
        TEMPORARY: /supabase-test
      </h1>
      <p className="text-xs text-[#9a948a] mb-6">
        Fetches published projects with anon key. Delete this page once
        verified.
      </p>
      <pre className="p-4 rounded-xl border border-white/15 bg-[#141416] overflow-auto">
        {JSON.stringify(payload, null, 2)}
      </pre>
    </main>
  );
}
