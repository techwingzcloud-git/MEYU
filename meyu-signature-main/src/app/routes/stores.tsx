import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchVendors } from "@/lib/marketplace";
import { Store } from "lucide-react";

export const Route = createFileRoute("/stores")({
  head: () => ({
    meta: [
      { title: "Stores — MEYU Signature" },
      {
        name: "description",
        content: "Browse premium marketplace stores curated for the MEYU patron.",
      },
    ],
  }),
  component: StoresPage,
});

function StoresPage() {
  const [q, setQ] = useState("");
  const { data: stores = [] } = useQuery({
    queryKey: ["stores"],
    queryFn: () => fetchVendors("seller"),
  });
  const list = stores.filter((s) => !q || s.business_name.toLowerCase().includes(q.toLowerCase()));
  return (
    <>
      <section className="border-b border-border/60">
        <div className="container-luxe py-16 text-center">
          <div className="text-xs tracking-luxe text-gold">The Marketplace</div>
          <h1 className="mt-4 font-display text-5xl md:text-6xl">
            Curated <span className="text-gold-gradient">stores</span>
          </h1>
          <p className="mt-5 max-w-xl mx-auto text-muted-foreground">
            Premium sellers and lifestyle brands, on one signature destination.
          </p>
        </div>
      </section>
      <section className="container-luxe py-10">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search stores"
          className="w-full md:max-w-sm bg-background border border-border px-4 py-2.5 text-sm focus:outline-none focus:border-gold"
        />
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {list.length === 0 ? (
            <div className="col-span-3 text-center text-muted-foreground py-16 border border-border/60">
              Stores arriving soon.
            </div>
          ) : (
            list.map((s) => (
              <Link
                key={s.user_id}
                to="/stores/$id"
                params={{ id: s.user_id }}
                className="group border border-border/60 hover:border-gold/40 transition p-6 block"
              >
                <div className="flex items-center gap-4">
                  <div className="h-14 w-14 bg-gold-gradient grid place-items-center text-ink">
                    <Store className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl group-hover:text-gold transition">
                      {s.business_name}
                    </h3>
                    {s.city && <div className="text-xs text-muted-foreground">{s.city}</div>}
                  </div>
                </div>
                {s.description && (
                  <p className="mt-4 text-sm text-muted-foreground line-clamp-2">{s.description}</p>
                )}
                <div className="mt-5 text-[10px] tracking-luxe text-gold">Visit Store →</div>
              </Link>
            ))
          )}
        </div>
      </section>
    </>
  );
}
