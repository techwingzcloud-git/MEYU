import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Mail, Phone, MessageCircle } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — MEYU Signature" },
      { name: "description", content: "Reach our concierge team." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const { user } = useAuth();
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!user) {
      toast.error("Please sign in to message concierge");
      return;
    }
    setLoading(true);
    const { error } = await supabase
      .from("support_tickets")
      .insert({ user_id: user.id, subject, message, status: "open" } as any);
    setLoading(false);
    if (error) {
      toast.error(error.message);
      return;
    }
    setSubject("");
    setMessage("");
    toast.success("Concierge will be in touch.");
  }
  return (
    <section className="container-luxe py-16 grid lg:grid-cols-2 gap-12">
      <div>
        <div className="text-xs tracking-luxe text-gold">Concierge</div>
        <h1 className="mt-4 font-display text-5xl">
          Talk to <span className="text-gold-gradient">MEYU</span>.
        </h1>
        <p className="mt-5 text-muted-foreground">
          Our concierge desk responds within one business day.
        </p>
        <div className="mt-10 space-y-4 text-sm">
          <div className="flex items-center gap-3">
            <Mail className="h-4 w-4 text-gold" /> concierge@meyusignature.com
          </div>
          <div className="flex items-center gap-3">
            <Phone className="h-4 w-4 text-gold" /> +91 90000 00000
          </div>
          <div className="flex items-center gap-3">
            <MessageCircle className="h-4 w-4 text-gold" /> Live chat · 10am–10pm IST
          </div>
        </div>
      </div>
      <form onSubmit={submit} className="border border-border/60 p-6 space-y-4">
        <h2 className="font-display text-2xl">Message concierge</h2>
        <input
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          required
          placeholder="Subject"
          className="w-full bg-transparent border border-border px-3 py-2.5 focus:outline-none focus:border-gold text-sm"
        />
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
          rows={6}
          placeholder="How can we help?"
          className="w-full bg-transparent border border-border px-3 py-2.5 focus:outline-none focus:border-gold text-sm"
        />
        <button
          disabled={loading}
          className="w-full bg-gold-gradient py-3 text-xs tracking-luxe text-ink disabled:opacity-60"
        >
          {loading ? "Sending…" : "Send"}
        </button>
      </form>
    </section>
  );
}
