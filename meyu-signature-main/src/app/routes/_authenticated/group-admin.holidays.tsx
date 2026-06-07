import { createFileRoute, Link } from "@tanstack/react-router";
import { Plane, ArrowLeft } from "lucide-react";

export const Route = createFileRoute("/_authenticated/group-admin/holidays")({
  component: HolidaysDivision,
});

function HolidaysDivision() {
  return (
    <div className="min-h-screen bg-ink">
      <div className="max-w-[1200px] mx-auto px-6 py-12">
        <Link
          to="/group-admin"
          className="inline-flex items-center gap-2 text-xs tracking-luxe text-muted-foreground hover:text-gold mb-8"
        >
          <ArrowLeft className="h-3 w-3" /> Back to Group Console
        </Link>
        <div className="flex items-center gap-4 mb-3">
          <div className="h-12 w-12 grid place-items-center border border-gold/60 text-gold">
            <Plane className="h-6 w-6" />
          </div>
          <div>
            <div className="text-[10px] tracking-luxe text-gold">DIVISION</div>
            <h1 className="font-display text-4xl text-gold-gradient">MEYU Holidays</h1>
          </div>
        </div>
        <p className="text-sm text-muted-foreground mb-12">
          Travel, tour packages & hospitality platform.
        </p>

        <div className="grid md:grid-cols-3 gap-4">
          {["Customers", "Tour Packages", "Hotels", "Bookings", "Travel Partners", "Revenue"].map(
            (m) => (
              <div key={m} className="border border-border/60 p-6">
                <div className="text-[10px] tracking-luxe text-muted-foreground">MODULE</div>
                <div className="mt-2 font-display text-xl">{m}</div>
                <div className="mt-4 text-[10px] tracking-luxe text-gold">COMING SOON</div>
              </div>
            ),
          )}
        </div>
      </div>
    </div>
  );
}
