import { Link } from "@tanstack/react-router";
import { Star, MapPin } from "lucide-react";
import type { MarketArtist } from "@/lib/marketplace";
import a1 from "@/assets/artist-1.jpg";

export function ArtistCard({ artist }: { artist: MarketArtist }) {
  const img = artist.profile_image || artist.banner_image || a1;
  const spec = artist.specializations?.[0] || "Makeup Artist";
  return (
    <Link to="/artists/$id" params={{ id: artist.user_id }} className="group block">
      <div className="relative overflow-hidden bg-muted aspect-[4/5]">
        <img
          src={img}
          alt={artist.display_name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-5">
          <div className="flex items-center gap-1 text-xs text-gold">
            <Star className="h-3 w-3 fill-current" /> {artist.rating?.toFixed(1) ?? "New"}
            {artist.experience_years ? (
              <span className="text-muted-foreground ml-1">· {artist.experience_years} yrs</span>
            ) : null}
          </div>
          <h3 className="mt-1 font-display text-2xl text-foreground group-hover:text-gold transition">
            {artist.display_name}
          </h3>
          <div className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
            {artist.city ? (
              <>
                <MapPin className="h-3 w-3" /> {artist.city}
              </>
            ) : null}
            <span>·</span>
            <span>{spec}</span>
          </div>
          <div className="mt-3 text-[10px] tracking-luxe text-gold/90">View Profile →</div>
        </div>
      </div>
    </Link>
  );
}
