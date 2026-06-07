import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { fetchArtistById, formatPrice, type MarketPackage } from "@/lib/marketplace";
import { Star, MapPin, Calendar, Check, Instagram, Clock } from "lucide-react";
import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { useNavigate } from "@tanstack/react-router";
import a1 from "@/assets/artist-1.jpg";

export const Route = createFileRoute("/artists/$id")({
  loader: async ({ params }) => {
    const data = await fetchArtistById(params.id);
    if (!data.profile) throw notFound();
    return data;
  },
  head: ({ loaderData }) => ({
    meta: loaderData?.profile
      ? [
          { title: `${loaderData.profile.display_name} — Makeup Artist` },
          {
            name: "description",
            content:
              loaderData.profile.bio ||
              `Book ${loaderData.profile.display_name} on MEYU Signature.`,
          },
          { property: "og:title", content: loaderData.profile.display_name },
          { property: "og:description", content: loaderData.profile.bio || "" },
          { property: "og:image", content: loaderData.profile.profile_image || a1 },
        ]
      : [],
  }),
  notFoundComponent: () => (
    <div className="container-luxe py-32 text-center">
      <h1 className="font-display text-4xl">Artist not found</h1>
      <Link to="/artists" className="mt-6 inline-block text-gold tracking-luxe text-xs">
        Back to artists
      </Link>
    </div>
  ),
  errorComponent: ({ error }) => (
    <div className="container-luxe py-32 text-center">
      <p className="text-muted-foreground">Couldn't load this artist: {error.message}</p>
    </div>
  ),
  component: ArtistDetail,
});

function ArtistDetail() {
  const { profile, packages } = Route.useLoaderData();
  const artistId = profile!.user_id;
  const img = profile!.profile_image || a1;

  return (
    <>
      <section className="container-luxe pt-10 pb-16 grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5">
          <div className="aspect-[4/5] overflow-hidden bg-muted relative">
            <img src={img} alt={profile!.display_name} className="h-full w-full object-cover" />
            <div className="absolute inset-0 ring-1 ring-gold/20" />
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="text-xs tracking-luxe text-gold">
            {profile!.specializations?.[0] || "Makeup Artist"}
          </div>
          <h1 className="mt-3 font-display text-5xl md:text-6xl">{profile!.display_name}</h1>
          <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1.5 text-gold">
              <Star className="h-4 w-4 fill-current" /> {(profile!.rating ?? 0).toFixed(1) || "New"}
            </span>
            {profile!.experience_years ? (
              <span>· {profile!.experience_years} years experience</span>
            ) : null}
            {profile!.city && (
              <span className="flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5" /> {profile!.city}
              </span>
            )}
          </div>
          {profile!.bio && (
            <p className="mt-6 text-muted-foreground leading-relaxed max-w-2xl">{profile!.bio}</p>
          )}

          <div className="hairline mt-8" />

          <h2 className="mt-8 font-display text-2xl mb-5">Service packages</h2>
          {packages.length === 0 ? (
            <div className="text-sm text-muted-foreground border border-border/60 p-6">
              No packages published yet.
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 gap-4">
              {packages.map((p: MarketPackage) => (
                <PackageCard
                  key={p.id}
                  pkg={p}
                  artistId={artistId}
                  artistName={profile!.display_name}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

function PackageCard({
  pkg,
  artistId,
  artistName,
}: {
  pkg: MarketPackage;
  artistId: string;
  artistName: string;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-border/60 p-5 hover:border-gold/40 transition">
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="font-display text-lg">{pkg.name}</h3>
        <span className="text-gold text-sm">{formatPrice(pkg.price)}</span>
      </div>
      <div className="text-xs text-muted-foreground mt-1 tracking-luxe flex items-center gap-1.5">
        <Clock className="h-3 w-3" /> {pkg.duration_minutes} min
      </div>
      {pkg.included.length > 0 && (
        <ul className="mt-4 space-y-1.5 text-sm text-foreground/80">
          {pkg.included.slice(0, 4).map((i) => (
            <li key={i} className="flex items-start gap-2">
              <Check className="h-3.5 w-3.5 text-gold mt-1 shrink-0" /> {i}
            </li>
          ))}
        </ul>
      )}
      <button
        onClick={() => setOpen(true)}
        className="mt-5 w-full inline-flex items-center justify-center gap-2 bg-gold-gradient py-3 text-xs tracking-luxe text-ink hover:opacity-90"
      >
        <Calendar className="h-3.5 w-3.5" /> Book this package
      </button>
      {open && (
        <BookingDialog
          pkg={pkg}
          artistId={artistId}
          artistName={artistName}
          onClose={() => setOpen(false)}
        />
      )}
    </div>
  );
}

function BookingDialog({
  pkg,
  artistId,
  artistName,
  onClose,
}: {
  pkg: MarketPackage;
  artistId: string;
  artistName: string;
  onClose: () => void;
}) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [date, setDate] = useState("");
  const [time, setTime] = useState("11:00");
  const [location, setLocation] = useState("");
  const [contact, setContact] = useState("");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!user) {
      navigate({ to: "/auth" });
      return;
    }
    setLoading(true);
    const { error } = await supabase.from("bookings").insert({
      user_id: user.id,
      vendor_artist_id: artistId,
      artist_id: artistId,
      artist_name: artistName,
      package_id: pkg.id,
      service_package: pkg.name,
      booking_date: date,
      booking_time: time,
      event_location: location,
      contact,
      notes,
      amount_paid: pkg.price,
    });
    setLoading(false);
    if (error) {
      toast.error(error.message);
      return;
    }
    toast.success("Booking requested — the artist will confirm shortly.");
    onClose();
    navigate({ to: "/account" });
  }

  return (
    <div
      className="fixed inset-0 z-50 bg-background/80 backdrop-blur grid place-items-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-card border border-gold/30 p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="text-xs tracking-luxe text-gold">Book · {artistName}</div>
        <h2 className="mt-2 font-display text-2xl">{pkg.name}</h2>
        <form onSubmit={submit} className="mt-6 space-y-4 text-sm">
          <Field label="Event date">
            <input
              type="date"
              required
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="cell"
            />
          </Field>
          <Field label="Time">
            <input
              type="time"
              required
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="cell"
            />
          </Field>
          <Field label="Event location">
            <input
              required
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Venue / city"
              className="cell"
            />
          </Field>
          <Field label="Contact number">
            <input
              required
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              className="cell"
            />
          </Field>
          <Field label="Notes (optional)">
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
              className="cell"
            />
          </Field>
          <div className="flex items-center justify-between pt-3 border-t border-border/60">
            <span className="text-muted-foreground text-xs">Total</span>
            <span className="font-display text-lg text-gold">{formatPrice(pkg.price)}</span>
          </div>
          <div className="flex gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 border border-border py-3 text-xs tracking-luxe hover:border-gold/40"
            >
              Cancel
            </button>
            <button
              disabled={loading}
              className="flex-1 bg-gold-gradient py-3 text-xs tracking-luxe text-ink disabled:opacity-60"
            >
              {loading ? "Booking…" : "Confirm Booking"}
            </button>
          </div>
        </form>
      </div>
      <style>{`.cell{width:100%;background:transparent;border:1px solid var(--border);padding:.6rem .8rem;font-size:.875rem;outline:none}.cell:focus{border-color:var(--gold)}`}</style>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <div className="text-[10px] tracking-luxe text-muted-foreground mb-1.5">{label}</div>
      {children}
    </label>
  );
}
