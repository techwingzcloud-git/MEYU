import { createFileRoute, Link } from "@tanstack/react-router";
import { useAuth } from "@/hooks/useAuth";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import {
  Scissors,
  Sparkles,
  Store,
  ShieldCheck,
  LogOut,
  LayoutDashboard,
  Brush,
} from "lucide-react";

export const Route = createFileRoute("/_authenticated/account")({
  component: AccountPage,
});

function AccountPage() {
  const { user, roles, signOut } = useAuth();

  const { data: applications = [] } = useQuery({
    queryKey: ["my-applications", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data } = await supabase
        .from("vendor_applications")
        .select("*")
        .eq("user_id", user!.id);
      return data ?? [];
    },
  });

  const isAdmin = roles.includes("admin");

  return (
    <div className="container-luxe py-16 md:py-20">
      <div className="flex items-start justify-between flex-wrap gap-4">
        <div>
          <div className="text-xs tracking-luxe text-gold">My Account</div>
          <h1 className="mt-2 font-display text-4xl md:text-5xl text-gold-gradient">
            {user?.user_metadata?.full_name || user?.email}
          </h1>
          <div className="mt-3 flex flex-wrap gap-2">
            {roles.map((r) => (
              <span
                key={r}
                className="text-[10px] tracking-luxe text-gold border border-gold/40 px-3 py-1"
              >
                {r}
              </span>
            ))}
          </div>
        </div>
        <button
          onClick={signOut}
          className="flex items-center gap-2 text-xs tracking-luxe text-muted-foreground hover:text-gold"
        >
          <LogOut className="h-4 w-4" /> Sign Out
        </button>
      </div>

      {isAdmin && (
        <Link
          to="/admin"
          className="mt-8 flex items-center justify-between border border-gold/40 bg-gold/5 p-6 hover:bg-gold/10 transition"
        >
          <div className="flex items-center gap-4">
            <ShieldCheck className="h-6 w-6 text-gold" />
            <div>
              <div className="font-display text-lg text-gold-gradient">Super Admin Dashboard</div>
              <div className="text-xs text-muted-foreground">
                Review applications, manage approvals
              </div>
            </div>
          </div>
          <span className="text-xs tracking-luxe text-gold">Enter →</span>
        </Link>
      )}

      <Link
        to="/customer"
        className="mt-4 flex items-center justify-between border border-gold/40 bg-gold/5 p-6 hover:bg-gold/10 transition"
      >
        <div className="flex items-center gap-4">
          <LayoutDashboard className="h-6 w-6 text-gold" />
          <div>
            <div className="font-display text-lg text-gold-gradient">Customer Studio</div>
            <div className="text-xs text-muted-foreground">
              Orders, bookings, wishlist, wallet & more
            </div>
          </div>
        </div>
        <span className="text-xs tracking-luxe text-gold">Enter →</span>
      </Link>

      {applications.some((a) => a.role === "boutique" && a.status === "approved") && (
        <Link
          to="/boutique"
          className="mt-4 flex items-center justify-between border border-gold/40 bg-gold/5 p-6 hover:bg-gold/10 transition"
        >
          <div className="flex items-center gap-4">
            <Scissors className="h-6 w-6 text-gold" />
            <div>
              <div className="font-display text-lg text-gold-gradient">Boutique Studio</div>
              <div className="text-xs text-muted-foreground">
                Products, orders, inventory, earnings & promotions
              </div>
            </div>
          </div>
          <span className="text-xs tracking-luxe text-gold">Enter →</span>
        </Link>
      )}

      {applications.some((a) => a.role === "artist" && a.status === "approved") && (
        <Link
          to="/artist"
          className="mt-4 flex items-center justify-between border border-gold/40 bg-gold/5 p-6 hover:bg-gold/10 transition"
        >
          <div className="flex items-center gap-4">
            <Brush className="h-6 w-6 text-gold" />
            <div>
              <div className="font-display text-lg text-gold-gradient">Artist Studio</div>
              <div className="text-xs text-muted-foreground">
                Portfolio, services, bookings, calendar & earnings
              </div>
            </div>
          </div>
          <span className="text-xs tracking-luxe text-gold">Enter →</span>
        </Link>
      )}

      {applications.some((a) => a.role === "seller" && a.status === "approved") && (
        <Link
          to="/seller"
          className="mt-4 flex items-center justify-between border border-gold/40 bg-gold/5 p-6 hover:bg-gold/10 transition"
        >
          <div className="flex items-center gap-4">
            <Store className="h-6 w-6 text-gold" />
            <div>
              <div className="font-display text-lg text-gold-gradient">Store Studio</div>
              <div className="text-xs text-muted-foreground">
                Products, orders, shipping, returns & analytics
              </div>
            </div>
          </div>
          <span className="text-xs tracking-luxe text-gold">Enter →</span>
        </Link>
      )}

      <div className="mt-12">
        <div className="text-xs tracking-luxe text-muted-foreground">My applications</div>
        {applications.length === 0 ? (
          <p className="mt-2 text-sm text-muted-foreground">No vendor applications yet.</p>
        ) : (
          <div className="mt-4 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {applications.map((app) => (
              <Link
                key={app.id}
                to="/pending"
                search={{ id: app.id }}
                className="border border-border/60 p-5 hover:border-gold transition"
              >
                <div className="text-xs tracking-luxe text-gold capitalize">{app.role}</div>
                <div className="mt-2 font-display text-xl">{app.business_name || "Untitled"}</div>
                <div className="mt-3 text-[10px] tracking-luxe">
                  <StatusBadge status={app.status} />
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>

      <div className="mt-12 hairline" />

      <div className="mt-12">
        <div className="text-xs tracking-luxe text-muted-foreground">Become a partner</div>
        <h2 className="mt-2 font-display text-2xl">Join MEYU Signature</h2>
        <p className="mt-2 text-sm text-muted-foreground max-w-2xl">
          Apply as a boutique, makeup artist or store seller. Applications are reviewed by our
          verification team — expect a response within 48 hours.
        </p>

        <div className="mt-6 grid sm:grid-cols-3 gap-4">
          <PartnerCard
            to="/apply/boutique"
            icon={<Scissors className="h-5 w-5" />}
            title="Boutique Partner"
            desc="List couture, sarees, lehengas, bridal"
            disabled={applications.some((a) => a.role === "boutique")}
          />
          <PartnerCard
            to="/apply/artist"
            icon={<Sparkles className="h-5 w-5" />}
            title="Makeup Artist"
            desc="Offer bridal, editorial & event services"
            disabled={applications.some((a) => a.role === "artist")}
          />
          <PartnerCard
            to="/apply/seller"
            icon={<Store className="h-5 w-5" />}
            title="Store Seller"
            desc="Multi-category marketplace storefront"
            disabled={applications.some((a) => a.role === "seller")}
          />
        </div>
      </div>
    </div>
  );
}

function PartnerCard({
  to,
  icon,
  title,
  desc,
  disabled,
}: {
  to: string;
  icon: React.ReactNode;
  title: string;
  desc: string;
  disabled?: boolean;
}) {
  if (disabled) {
    return (
      <div className="border border-border/40 p-6 opacity-50">
        <div className="text-gold">{icon}</div>
        <div className="mt-3 font-display text-lg">{title}</div>
        <div className="text-xs text-muted-foreground mt-1">{desc}</div>
        <div className="mt-3 text-[10px] tracking-luxe text-gold">Application submitted</div>
      </div>
    );
  }
  return (
    <Link to={to} className="border border-border/60 p-6 hover:border-gold transition block">
      <div className="text-gold">{icon}</div>
      <div className="mt-3 font-display text-lg">{title}</div>
      <div className="text-xs text-muted-foreground mt-1">{desc}</div>
      <div className="mt-4 text-[10px] tracking-luxe text-gold">Apply →</div>
    </Link>
  );
}

export function StatusBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    submitted: "text-gold border-gold/40",
    pending_review: "text-gold border-gold/40",
    under_verification: "text-gold border-gold/40",
    approved: "text-emerald-400 border-emerald-400/40",
    rejected: "text-destructive border-destructive/40",
    suspended: "text-destructive border-destructive/40",
    draft: "text-muted-foreground border-border/60",
  };
  return (
    <span
      className={`tracking-luxe border px-2 py-1 ${map[status] ?? "text-muted-foreground border-border/60"}`}
    >
      {status.replace(/_/g, " ")}
    </span>
  );
}
