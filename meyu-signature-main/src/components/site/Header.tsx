import { Link, useNavigate } from "@tanstack/react-router";
import { Search, Heart, ShoppingBag, User, Menu, X } from "lucide-react";
import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useCart } from "@/hooks/useCart";
import { useWishlist } from "@/hooks/useWishlist";

const nav = [
  { to: "/signature", label: "Home" },
  { to: "/shop", label: "Shop" },
  { to: "/boutiques", label: "Boutiques" },
  { to: "/artists", label: "Artists" },
  { to: "/stores", label: "Wholesale" },
  { to: "/offers", label: "Manufacture" },
  { to: "/signature", label: "MEYU Signature" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [q, setQ] = useState("");
  const navigate = useNavigate();
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-xl">
      <div className="hairline" />
      <div className="container-luxe flex h-16 items-center justify-between gap-6 md:h-20">
        <button
          aria-label="Menu"
          className="md:hidden text-foreground/80"
          onClick={() => setOpen((v) => !v)}
        >
          <Menu className="h-5 w-5" />
        </button>

        <Link to="/signature" className="flex items-baseline gap-2 mx-auto md:mx-0">
          <span className="font-display text-[2.05rem] md:text-[2.6rem] font-bold tracking-luxe text-gold-gradient leading-none drop-shadow-[0_1px_8px_rgba(201,161,74,0.35)]">
            MEYU
          </span>
          <span className="font-display text-sm md:text-base font-semibold tracking-luxe text-muted-foreground">
            Signature
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-6 text-xs tracking-luxe text-foreground/70">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="hover:text-gold transition-colors"
              activeProps={{ className: "text-gold" }}
              activeOptions={{ exact: n.to === "/" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <AuthControls onSearch={() => setSearchOpen(true)} />
      </div>

      {searchOpen && (
        <div className="border-t border-gold/20 bg-background/95">
          <form
            className="container-luxe py-4 flex items-center gap-3"
            onSubmit={(e) => {
              e.preventDefault();
              if (q.trim()) {
                navigate({ to: "/search", search: { q: q.trim() } });
                setSearchOpen(false);
              }
            }}
          >
            <Search className="h-4 w-4 text-gold" />
            <input
              autoFocus
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search couture, boutiques, artists…"
              className="flex-1 bg-transparent text-sm focus:outline-none placeholder:text-muted-foreground"
            />
            <button
              type="button"
              onClick={() => setSearchOpen(false)}
              aria-label="Close"
              className="text-muted-foreground hover:text-gold"
            >
              <X className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}

      {open && (
        <div className="lg:hidden border-t border-border/60 bg-background/95">
          <nav className="container-luxe py-4 flex flex-col gap-3 text-sm tracking-luxe">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                className="py-1.5 text-foreground/80 hover:text-gold"
              >
                {n.label}
              </Link>
            ))}
            <Link
              to="/wishlist"
              onClick={() => setOpen(false)}
              className="py-1.5 text-foreground/80 hover:text-gold"
            >
              Wishlist
            </Link>
            <Link
              to="/account"
              onClick={() => setOpen(false)}
              className="py-1.5 text-foreground/80 hover:text-gold"
            >
              Account
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}

function AuthControls({ onSearch }: { onSearch: () => void }) {
  const { user } = useAuth();
  const cart = useCart();
  const wishlist = useWishlist();
  const cartCount = cart.items.reduce((s, i) => s + i.quantity, 0);
  const wishCount = wishlist.items.length;
  return (
    <div className="flex items-center gap-4 md:gap-5 text-foreground/80">
      <button aria-label="Search" onClick={onSearch} className="hover:text-gold transition">
        <Search className="h-[18px] w-[18px]" />
      </button>
      <Link
        to={user ? "/account" : "/auth"}
        aria-label="Account"
        className="hover:text-gold transition hidden md:inline-flex"
      >
        <User className="h-[18px] w-[18px]" />
      </Link>
      <Link
        to="/wishlist"
        aria-label="Wishlist"
        className="hover:text-gold transition hidden md:inline-flex relative"
      >
        <Heart className="h-[18px] w-[18px]" />
        {wishCount > 0 && (
          <span className="absolute -top-2 -right-2 h-4 min-w-4 px-1 rounded-full bg-gold text-[10px] font-medium text-ink grid place-items-center">
            {wishCount}
          </span>
        )}
      </Link>
      <Link to="/cart" className="hover:text-gold transition relative">
        <ShoppingBag className="h-[18px] w-[18px]" />
        {cartCount > 0 && (
          <span className="absolute -top-2 -right-2 h-4 min-w-4 px-1 rounded-full bg-gold text-[10px] font-medium text-ink grid place-items-center">
            {cartCount}
          </span>
        )}
      </Link>
    </div>
  );
}
