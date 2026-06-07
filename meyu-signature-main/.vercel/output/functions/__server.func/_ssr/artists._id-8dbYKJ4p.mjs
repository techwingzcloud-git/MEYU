import { j as jsxRuntimeExports, r as reactExports } from "../_libs/react.mjs";
import { n as Route$1l, h as a1, f as formatPrice, u as useAuth } from "./router-D7_qdocX.mjs";
import { s as supabase } from "./client-CTpR3cC5.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { e as useNavigate } from "../_libs/tanstack__react-router.mjs";
import { o as Star, k as MapPin, y as Clock, j as Check, z as Calendar } from "../_libs/lucide-react.mjs";
import "../_libs/tanstack__query-core.mjs";
import "../_libs/tanstack__react-query.mjs";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
import "node:stream";
import "../_libs/zod.mjs";
import "../_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "../_libs/isbot.mjs";
import "../_libs/supabase__supabase-js.mjs";
import "../_libs/supabase__postgrest-js.mjs";
import "../_libs/supabase__realtime-js.mjs";
import "../_libs/supabase__phoenix.mjs";
import "../_libs/supabase__storage-js.mjs";
import "../_libs/iceberg-js.mjs";
import "../_libs/supabase__auth-js.mjs";
import "tslib";
import "../_libs/supabase__functions-js.mjs";
function ArtistDetail() {
  const {
    profile,
    packages
  } = Route$1l.useLoaderData();
  const artistId = profile.user_id;
  const img = profile.profile_image || a1;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "container-luxe pt-10 pb-16 grid lg:grid-cols-12 gap-10", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:col-span-5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "aspect-[4/5] overflow-hidden bg-muted relative", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: img, alt: profile.display_name, className: "h-full w-full object-cover" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 ring-1 ring-gold/20" })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-7", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-luxe text-gold", children: profile.specializations?.[0] || "Makeup Artist" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "mt-3 font-display text-5xl md:text-6xl", children: profile.display_name }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 flex flex-wrap items-center gap-4 text-sm text-muted-foreground", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5 text-gold", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "h-4 w-4 fill-current" }),
          " ",
          (profile.rating ?? 0).toFixed(1) || "New"
        ] }),
        profile.experience_years ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
          "· ",
          profile.experience_years,
          " years experience"
        ] }) : null,
        profile.city && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-3.5 w-3.5" }),
          " ",
          profile.city
        ] })
      ] }),
      profile.bio && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-6 text-muted-foreground leading-relaxed max-w-2xl", children: profile.bio }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hairline mt-8" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-8 font-display text-2xl mb-5", children: "Service packages" }),
      packages.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm text-muted-foreground border border-border/60 p-6", children: "No packages published yet." }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid sm:grid-cols-2 gap-4", children: packages.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx(PackageCard, { pkg: p, artistId, artistName: profile.display_name }, p.id)) })
    ] })
  ] }) });
}
function PackageCard({
  pkg,
  artistId,
  artistName
}) {
  const [open, setOpen] = reactExports.useState(false);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-border/60 p-5 hover:border-gold/40 transition", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-baseline justify-between gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-lg", children: pkg.name }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gold text-sm", children: formatPrice(pkg.price) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground mt-1 tracking-luxe flex items-center gap-1.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-3 w-3" }),
      " ",
      pkg.duration_minutes,
      " min"
    ] }),
    pkg.included.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "mt-4 space-y-1.5 text-sm text-foreground/80", children: pkg.included.slice(0, 4).map((i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-start gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "h-3.5 w-3.5 text-gold mt-1 shrink-0" }),
      " ",
      i
    ] }, i)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setOpen(true), className: "mt-5 w-full inline-flex items-center justify-center gap-2 bg-gold-gradient py-3 text-xs tracking-luxe text-ink hover:opacity-90", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "h-3.5 w-3.5" }),
      " Book this package"
    ] }),
    open && /* @__PURE__ */ jsxRuntimeExports.jsx(BookingDialog, { pkg, artistId, artistName, onClose: () => setOpen(false) })
  ] });
}
function BookingDialog({
  pkg,
  artistId,
  artistName,
  onClose
}) {
  const {
    user
  } = useAuth();
  const navigate = useNavigate();
  const [date, setDate] = reactExports.useState("");
  const [time, setTime] = reactExports.useState("11:00");
  const [location, setLocation] = reactExports.useState("");
  const [contact, setContact] = reactExports.useState("");
  const [notes, setNotes] = reactExports.useState("");
  const [loading, setLoading] = reactExports.useState(false);
  async function submit(e) {
    e.preventDefault();
    if (!user) {
      navigate({
        to: "/auth"
      });
      return;
    }
    setLoading(true);
    const {
      error
    } = await supabase.from("bookings").insert({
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
      amount_paid: pkg.price
    });
    setLoading(false);
    if (error) {
      toast.error(error.message);
      return;
    }
    toast.success("Booking requested — the artist will confirm shortly.");
    onClose();
    navigate({
      to: "/account"
    });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "fixed inset-0 z-50 bg-background/80 backdrop-blur grid place-items-center p-4", onClick: onClose, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full max-w-md bg-card border border-gold/30 p-6", onClick: (e) => e.stopPropagation(), children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs tracking-luxe text-gold", children: [
        "Book · ",
        artistName
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-2 font-display text-2xl", children: pkg.name }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: submit, className: "mt-6 space-y-4 text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Event date", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "date", required: true, value: date, onChange: (e) => setDate(e.target.value), className: "cell" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Time", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "time", required: true, value: time, onChange: (e) => setTime(e.target.value), className: "cell" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Event location", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { required: true, value: location, onChange: (e) => setLocation(e.target.value), placeholder: "Venue / city", className: "cell" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Contact number", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { required: true, value: contact, onChange: (e) => setContact(e.target.value), className: "cell" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Notes (optional)", children: /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { value: notes, onChange: (e) => setNotes(e.target.value), rows: 3, className: "cell" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between pt-3 border-t border-border/60", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-xs", children: "Total" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-lg text-gold", children: formatPrice(pkg.price) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 pt-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: onClose, className: "flex-1 border border-border py-3 text-xs tracking-luxe hover:border-gold/40", children: "Cancel" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { disabled: loading, className: "flex-1 bg-gold-gradient py-3 text-xs tracking-luxe text-ink disabled:opacity-60", children: loading ? "Booking…" : "Confirm Booking" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("style", { children: `.cell{width:100%;background:transparent;border:1px solid var(--border);padding:.6rem .8rem;font-size:.875rem;outline:none}.cell:focus{border-color:var(--gold)}` })
  ] });
}
function Field({
  label,
  children
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "block", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] tracking-luxe text-muted-foreground mb-1.5", children: label }),
    children
  ] });
}
export {
  ArtistDetail as component
};
