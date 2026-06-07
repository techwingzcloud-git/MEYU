import { createFileRoute } from "@tanstack/react-router";
import { useAuth } from "@/hooks/useAuth";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Wallet, Download, ArrowDownLeft, ArrowUpRight } from "lucide-react";

export const Route = createFileRoute("/_authenticated/customer/wallet")({
  component: WalletPage,
});

const TYPE_META: Record<string, { label: string; positive: boolean }> = {
  purchase: { label: "Purchase", positive: false },
  booking: { label: "Booking", positive: false },
  refund: { label: "Refund", positive: true },
  wallet_credit: { label: "Wallet credit", positive: true },
};

function WalletPage() {
  const { user } = useAuth();

  const { data: profile } = useQuery({
    queryKey: ["profile", user?.id],
    enabled: !!user,
    queryFn: async () =>
      (await supabase.from("profiles").select("wallet_balance").eq("id", user!.id).maybeSingle())
        .data,
  });

  const { data: txns = [] } = useQuery({
    queryKey: ["wallet", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data } = await supabase
        .from("wallet_transactions")
        .select("*")
        .eq("user_id", user!.id)
        .order("created_at", { ascending: false });
      return data ?? [];
    },
  });

  const totalSpent = txns
    .filter((t) => !TYPE_META[t.type]?.positive)
    .reduce((s, t) => s + Number(t.amount), 0);

  return (
    <div className="space-y-6">
      <h1 className="font-display text-3xl text-gold-gradient">Wallet & Payments</h1>

      <div className="grid sm:grid-cols-2 gap-4">
        <div className="border border-gold/40 bg-gold/5 p-6">
          <div className="flex items-center gap-2 text-xs tracking-luxe text-gold">
            <Wallet className="h-4 w-4" /> Wallet balance
          </div>
          <div className="mt-3 font-display text-4xl text-gold-gradient">
            ₹{Number(profile?.wallet_balance ?? 0).toLocaleString("en-IN")}
          </div>
        </div>
        <div className="border border-border/60 p-6">
          <div className="text-xs tracking-luxe text-muted-foreground">Total spent</div>
          <div className="mt-3 font-display text-4xl">₹{totalSpent.toLocaleString("en-IN")}</div>
        </div>
      </div>

      <div>
        <div className="text-xs tracking-luxe text-muted-foreground mb-3">Recent transactions</div>
        {txns.length === 0 ? (
          <div className="border border-border/60 p-8 text-center text-sm text-muted-foreground">
            No transactions yet.
          </div>
        ) : (
          <div className="border border-border/60 divide-y divide-border/60">
            {txns.map((t) => {
              const meta = TYPE_META[t.type] ?? { label: t.type, positive: false };
              const Icon = meta.positive ? ArrowDownLeft : ArrowUpRight;
              return (
                <div key={t.id} className="p-4 flex items-center gap-3">
                  <div
                    className={`h-9 w-9 rounded-full grid place-items-center ${meta.positive ? "bg-emerald-400/10 text-emerald-400" : "bg-destructive/10 text-destructive"}`}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm">{t.description ?? meta.label}</div>
                    <div className="text-[10px] text-muted-foreground">
                      {new Date(t.created_at).toLocaleString()}
                    </div>
                  </div>
                  <div
                    className={`font-display ${meta.positive ? "text-emerald-400" : "text-foreground"}`}
                  >
                    {meta.positive ? "+" : "−"}₹{Number(t.amount).toLocaleString("en-IN")}
                  </div>
                  <button
                    className="text-muted-foreground hover:text-gold"
                    title="Download receipt"
                  >
                    <Download className="h-3.5 w-3.5" />
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
