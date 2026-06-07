import { createFileRoute } from "@tanstack/react-router";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { useState } from "react";
import { toast } from "sonner";
import { KeyRound, Mail, Phone, Smartphone, Clock } from "lucide-react";

export const Route = createFileRoute("/_authenticated/customer/security")({
  component: SecurityPage,
});

function SecurityPage() {
  const { user } = useAuth();
  const [pw, setPw] = useState({ next: "", confirm: "" });
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const changePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (pw.next.length < 8) return toast.error("Min 8 characters");
    if (pw.next !== pw.confirm) return toast.error("Passwords do not match");
    const { error } = await supabase.auth.updateUser({ password: pw.next });
    if (error) return toast.error(error.message);
    toast.success("Password updated");
    setPw({ next: "", confirm: "" });
  };

  const updateEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    const { error } = await supabase.auth.updateUser({ email });
    if (error) return toast.error(error.message);
    toast.success("Confirmation email sent");
  };

  const updatePhone = async (e: React.FormEvent) => {
    e.preventDefault();
    await supabase.from("profiles").update({ phone }).eq("id", user!.id);
    toast.success("Mobile number saved");
  };

  return (
    <div className="space-y-6">
      <h1 className="font-display text-3xl text-gold-gradient">Security Settings</h1>

      <Section icon={KeyRound} title="Change password">
        <form onSubmit={changePassword} className="grid sm:grid-cols-2 gap-3">
          <input
            type="password"
            placeholder="New password"
            value={pw.next}
            onChange={(e) => setPw({ ...pw, next: e.target.value })}
            className="bg-background border border-border/60 px-3 py-2 text-sm focus:border-gold outline-none"
          />
          <input
            type="password"
            placeholder="Confirm password"
            value={pw.confirm}
            onChange={(e) => setPw({ ...pw, confirm: e.target.value })}
            className="bg-background border border-border/60 px-3 py-2 text-sm focus:border-gold outline-none"
          />
          <button className="sm:col-span-2 bg-gold-gradient text-ink px-4 py-2.5 text-xs tracking-luxe w-fit">
            Update password
          </button>
        </form>
      </Section>

      <Section icon={Mail} title="Change email" subtitle={user?.email ?? ""}>
        <form onSubmit={updateEmail} className="flex gap-2">
          <input
            required
            type="email"
            placeholder="new@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="flex-1 bg-background border border-border/60 px-3 py-2 text-sm focus:border-gold outline-none"
          />
          <button className="bg-gold-gradient text-ink px-4 py-2 text-xs tracking-luxe">
            Send confirm
          </button>
        </form>
      </Section>

      <Section icon={Phone} title="Change mobile">
        <form onSubmit={updatePhone} className="flex gap-2">
          <input
            required
            placeholder="+91 99999 99999"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="flex-1 bg-background border border-border/60 px-3 py-2 text-sm focus:border-gold outline-none"
          />
          <button className="bg-gold-gradient text-ink px-4 py-2 text-xs tracking-luxe">
            Save
          </button>
        </form>
      </Section>

      <Section icon={Smartphone} title="Two-factor authentication" subtitle="Coming soon">
        <button
          disabled
          className="border border-border/60 px-4 py-2 text-xs tracking-luxe text-muted-foreground opacity-50"
        >
          Enable 2FA
        </button>
      </Section>

      <Section icon={Clock} title="Session info">
        <div className="text-xs space-y-1 text-muted-foreground">
          <div>
            Last sign-in:{" "}
            {user?.last_sign_in_at ? new Date(user.last_sign_in_at).toLocaleString() : "—"}
          </div>
          <div>
            Account created: {user?.created_at ? new Date(user.created_at).toLocaleString() : "—"}
          </div>
        </div>
      </Section>
    </div>
  );
}

function Section({
  icon: Icon,
  title,
  subtitle,
  children,
}: {
  icon: typeof KeyRound;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="border border-border/60 p-5">
      <div className="flex items-center gap-2 mb-1">
        <Icon className="h-4 w-4 text-gold" />
        <div className="font-display text-lg">{title}</div>
      </div>
      {subtitle && <div className="text-xs text-muted-foreground mb-3">{subtitle}</div>}
      <div className="mt-3">{children}</div>
    </div>
  );
}
