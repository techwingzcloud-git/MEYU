import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

export const Route = createFileRoute("/reset-password")({
  head: () => ({
    meta: [
      { title: "Reset Password · MEYU Signature" },
      { name: "description", content: "Set a new password for your MEYU Signature account." },
    ],
  }),
  component: ResetPasswordPage,
});

function ResetPasswordPage() {
  const nav = useNavigate();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    // Supabase places the recovery session in the URL hash on arrival.
    const hash = typeof window !== "undefined" ? window.location.hash : "";
    if (hash.includes("type=recovery") || hash.includes("access_token")) {
      setReady(true);
      return;
    }
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) setReady(true);
    });
  }, []);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (password.length < 8) return toast.error("Password must be at least 8 characters.");
    if (password !== confirm) return toast.error("Passwords do not match.");
    setLoading(true);
    try {
      const { error } = await supabase.auth.updateUser({ password });
      if (error) throw error;
      toast.success("Password updated. Please sign in.");
      await supabase.auth.signOut();
      nav({ to: "/auth" });
    } catch (err: any) {
      toast.error(err.message ?? "Could not update password.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container-luxe py-16 md:py-24 grid place-items-center">
      <div className="w-full max-w-md border border-border/60 bg-card/40 backdrop-blur-xl p-8 md:p-10">
        <div className="text-center">
          <div className="text-xs tracking-luxe text-gold">MEYU Signature</div>
          <h1 className="mt-3 font-display text-3xl text-gold-gradient">Set a new password</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            {ready ? "Choose a strong password (min 8 characters)." : "Validating reset link…"}
          </p>
        </div>

        {ready && (
          <form onSubmit={submit} className="mt-8 space-y-4">
            <Field label="New password" value={password} onChange={setPassword} type="password" />
            <Field label="Confirm password" value={confirm} onChange={setConfirm} type="password" />
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gold-gradient text-ink py-3 text-xs tracking-luxe hover:opacity-90 transition disabled:opacity-50"
            >
              {loading ? "Updating…" : "Update password"}
            </button>
          </form>
        )}

        <div className="mt-8 pt-6 border-t border-border/40 text-center">
          <Link to="/auth" className="text-xs tracking-luxe text-muted-foreground hover:text-gold">
            ← Back to sign in
          </Link>
        </div>
      </div>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
}) {
  return (
    <label className="block">
      <div className="text-[10px] tracking-luxe text-muted-foreground mb-2">{label}</div>
      <input
        type={type}
        value={value}
        required
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-transparent border border-border/60 px-4 py-3 text-sm focus:border-gold focus:outline-none transition"
      />
    </label>
  );
}
