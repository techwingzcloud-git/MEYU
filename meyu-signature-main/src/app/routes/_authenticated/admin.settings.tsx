import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/admin/settings")({
  component: AdminSettings,
});

const SECTIONS = [
  { key: "general", label: "General" },
  { key: "payment", label: "Payment Gateways" },
  { key: "email", label: "Email" },
  { key: "sms", label: "SMS" },
  { key: "security", label: "Security" },
] as const;

function AdminSettings() {
  const qc = useQueryClient();
  const { data: rows = [] } = useQuery({
    queryKey: ["admin-settings"],
    queryFn: async () => {
      const { data } = await supabase.from("platform_settings").select("*");
      return data ?? [];
    },
  });

  async function save(key: string, value: string) {
    let parsed: unknown;
    try {
      parsed = JSON.parse(value);
    } catch {
      return toast.error("Invalid JSON");
    }
    const { error } = await supabase
      .from("platform_settings")
      .upsert({ key, value: parsed as never });
    if (error) return toast.error(error.message);
    toast.success("Saved");
    qc.invalidateQueries({ queryKey: ["admin-settings"] });
  }

  return (
    <div className="space-y-6">
      <h1 className="font-display text-4xl text-gold-gradient">System settings</h1>
      <div className="space-y-6">
        {SECTIONS.map((s) => {
          const row = rows.find((r) => r.key === s.key);
          const initial = JSON.stringify(row?.value ?? {}, null, 2);
          return (
            <form
              key={s.key}
              onSubmit={(e) => {
                e.preventDefault();
                const fd = new FormData(e.currentTarget);
                save(s.key, String(fd.get("value")));
              }}
              className="border border-border/60 p-5 space-y-3"
            >
              <div className="font-display text-lg">{s.label}</div>
              <textarea
                name="value"
                defaultValue={initial}
                rows={6}
                className="w-full bg-background border border-border/60 px-3 py-2 text-xs font-mono"
              />
              <button className="bg-gold-gradient text-ink text-xs tracking-luxe px-4 py-1.5">
                Save
              </button>
            </form>
          );
        })}
      </div>
    </div>
  );
}
