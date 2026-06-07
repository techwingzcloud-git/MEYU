import { Link } from "@tanstack/react-router";
import { Instagram, Facebook, Youtube } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-32 border-t border-border/60 bg-background">
      <div className="hairline" />
      <div className="container-luxe py-16 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-1">
          <div className="font-display text-2xl tracking-luxe text-gold-gradient">MEYU</div>
          <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
            India's premier luxury marketplace for boutique couture and artisan beauty.
          </p>
          <div className="mt-5 flex gap-4 text-muted-foreground">
            <a href="#" aria-label="Instagram" className="hover:text-gold">
              <Instagram className="h-4 w-4" />
            </a>
            <a href="#" aria-label="Facebook" className="hover:text-gold">
              <Facebook className="h-4 w-4" />
            </a>
            <a href="#" aria-label="YouTube" className="hover:text-gold">
              <Youtube className="h-4 w-4" />
            </a>
          </div>
        </div>

        {[
          {
            title: "Shop",
            links: [
              ["All Products", "/shop"],
              ["Boutiques", "/boutiques"],
              ["Stores", "/stores"],
              ["Offers", "/offers"],
            ],
          },
          {
            title: "Beauty",
            links: [
              ["Makeup Artists", "/artists"],
              ["Wishlist", "/wishlist"],
              ["My Account", "/account"],
              ["Journal", "/journal"],
            ],
          },
          {
            title: "Atelier",
            links: [
              ["About", "/about"],
              ["Contact", "/contact"],
              ["Help Center", "/help"],
              ["Privacy", "/privacy"],
              ["Terms", "/terms"],
              ["Refund Policy", "/refund"],
            ],
          },
        ].map((col) => (
          <div key={col.title}>
            <div className="text-xs tracking-luxe text-gold mb-4">{col.title}</div>
            <ul className="space-y-2.5 text-sm text-foreground/75">
              {col.links.map(([label, to]) => (
                <li key={label}>
                  <Link to={to as string} className="hover:text-gold transition">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-border/60">
        <div className="container-luxe py-5 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} MEYU Signature. All rights reserved.</p>
          <p className="tracking-luxe">Crafted in India · Worldwide shipping</p>
        </div>
      </div>
    </footer>
  );
}
