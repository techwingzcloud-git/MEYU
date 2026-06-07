import { createFileRoute } from "@tanstack/react-router";
import { useAuth } from "@/hooks/useAuth";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useState } from "react";
import { LifeBuoy, ChevronDown } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/customer/support")({
  component: SupportPage,
});

const CATEGORIES = ["orders", "payments", "bookings", "returns", "account"] as const;

const FAQ = [
  {
    q: "How do I track my order?",
    a: "Open the Order Tracking module from the sidebar to see live status, courier, and ETA.",
  },
  {
    q: "When will I be refunded?",
    a: "Refunds are issued within 5–7 business days after we receive returned items.",
  },
  {
    q: "Can I reschedule a makeup booking?",
    a: "Yes — open the booking from the Bookings module and choose Reschedule, up to 24h before the slot.",
  },
  {
    q: "How do I become a verified buyer?",
    a: "Verify your email and mobile number from My Profile to unlock concierge support.",
  },
];

function SupportPage() {
  const { user } = useAuth();
  const qc = useQueryClient();
  const [form, setForm] = useState({
    category: "orders" as (typeof CATEGORIES)[number],
    subject: "",
    description: "",
  });
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const { data: tickets = [] } = useQuery({
    queryKey: ["tickets", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data } = await supabase
        .from("support_tickets")
        .select("*")
        .eq("user_id", user!.id)
        .order("created_at", { ascending: false });
      return data ?? [];
    },
  });

  const create = useMutation({
    mutationFn: async () => {
      const { error } = await supabase
        .from("support_tickets")
        .insert({ ...form, user_id: user!.id });
      if (error) throw error;
    },
    onSuccess: () => {
      toast.success("Ticket raised");
      setForm({ category: "orders", subject: "", description: "" });
      qc.invalidateQueries({ queryKey: ["tickets"] });
    },
    onError: (e: Error) => toast.error(e.message),
  });

  return (
    <div className="space-y-6">
      <h1 className="font-display text-3xl text-gold-gradient">Support Center</h1>

      <div className="border border-border/60 p-5">
        <div className="flex items-center gap-2">
          <LifeBuoy className="h-4 w-4 text-gold" />
          <div className="font-display text-lg">Raise a support ticket</div>
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            create.mutate();
          }}
          className="mt-4 grid sm:grid-cols-2 gap-3"
        >
          <select
            value={form.category}
            onChange={(e) =>
              setForm({ ...form, category: e.target.value as (typeof CATEGORIES)[number] })
            }
            className="bg-background border border-border/60 px-3 py-2 text-sm focus:border-gold outline-none capitalize"
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <input
            required
            placeholder="Subject"
            value={form.subject}
            onChange={(e) => setForm({ ...form, subject: e.target.value })}
            className="bg-background border border-border/60 px-3 py-2 text-sm focus:border-gold outline-none"
          />
          <textarea
            required
            rows={3}
            placeholder="Describe the issue"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="sm:col-span-2 bg-background border border-border/60 px-3 py-2 text-sm focus:border-gold outline-none"
          />
          <button className="sm:col-span-2 bg-gold-gradient text-ink px-4 py-2.5 text-xs tracking-luxe w-fit">
            Submit ticket
          </button>
        </form>
      </div>

      <div>
        <div className="text-xs tracking-luxe text-muted-foreground mb-3">My tickets</div>
        {tickets.length === 0 ? (
          <div className="border border-border/60 p-6 text-sm text-muted-foreground text-center">
            No tickets yet.
          </div>
        ) : (
          <div className="border border-border/60 divide-y divide-border/60">
            {tickets.map((t) => (
              <div key={t.id} className="p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-[10px] tracking-luxe text-muted-foreground">
                      {t.ticket_number} · {t.category}
                    </div>
                    <div className="mt-1 text-sm">{t.subject}</div>
                  </div>
                  <span
                    className={`text-[10px] tracking-luxe border px-2 py-1 ${
                      t.status === "resolved" || t.status === "closed"
                        ? "text-emerald-400 border-emerald-400/40"
                        : "text-gold border-gold/40"
                    }`}
                  >
                    {t.status.replace("_", " ")}
                  </span>
                </div>
                {t.admin_response && (
                  <div className="mt-3 bg-gold/5 border border-gold/20 p-3 text-xs">
                    <div className="text-[10px] tracking-luxe text-gold mb-1">Support reply</div>
                    {t.admin_response}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      <div>
        <div className="text-xs tracking-luxe text-muted-foreground mb-3">FAQ</div>
        <div className="border border-border/60 divide-y divide-border/60">
          {FAQ.map((f, i) => (
            <button
              key={i}
              onClick={() => setOpenFaq(openFaq === i ? null : i)}
              className="w-full text-left p-4 hover:bg-gold/5 transition"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm">{f.q}</span>
                <ChevronDown
                  className={`h-4 w-4 text-gold transition ${openFaq === i ? "rotate-180" : ""}`}
                />
              </div>
              {openFaq === i && <p className="mt-2 text-xs text-muted-foreground">{f.a}</p>}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
