import { useQuery } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Calendar } from "lucide-react";

import { supabase } from "@/integrations/supabase/client";
import { formatPrice } from "@/lib/marketplace";

function AccountBookingsPage() {
  const { data: bookings = [] } = useQuery({
    queryKey: ["my-bookings"],
    queryFn: async () => {
      const { data } = await supabase
        .from("bookings")
        .select("*")
        .order("booking_date", { ascending: false });
      return data || [];
    },
  });

  return (
    <div className="container-luxe py-16">
      <div className="text-xs tracking-luxe text-gold">Account</div>
      <h1 className="mt-3 font-display text-4xl md:text-5xl">My Bookings</h1>
      <div className="mt-10 space-y-4">
        {bookings.length === 0 ? (
          <div className="border border-border/60 p-10 text-center text-muted-foreground">
            <Calendar className="h-8 w-8 mx-auto mb-3 text-gold" /> No bookings yet.
            <div className="mt-4">
              <Link to="/artists" className="text-gold underline-offset-4 hover:underline">
                Browse artists
              </Link>
            </div>
          </div>
        ) : (
          bookings.map((b: any) => (
            <div
              key={b.id}
              className="border border-border/60 p-5 flex flex-wrap justify-between gap-3"
            >
              <div>
                <div className="text-[10px] tracking-luxe text-gold">{b.booking_number}</div>
                <h3 className="mt-1 font-display text-lg">{b.artist_name}</h3>
                <div className="text-sm text-muted-foreground mt-1">
                  {b.service_package} - {b.booking_date} {b.booking_time}
                </div>
                {b.event_location && (
                  <div className="text-xs text-muted-foreground mt-1">{b.event_location}</div>
                )}
              </div>
              <div className="flex items-center gap-4">
                <span className="text-xs uppercase tracking-luxe border border-gold/40 px-2.5 py-1 text-gold">
                  {b.status}
                </span>
                <span className="font-display">{formatPrice(Number(b.amount_paid))}</span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export const Route = createFileRoute("/_authenticated/account/bookings")({
  head: () => ({ meta: [{ title: "My Bookings - MEYU Signature" }] }),
  component: AccountBookingsPage,
});
