import { b as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { Q as QueryClientProvider, u as useQueryClient, a as useQuery, b as useMutation } from "../_libs/tanstack__react-query.mjs";
import { c as createRouter, a as createRootRouteWithContext, u as useRouter, L as Link, b as useRouterState, O as Outlet, H as HeadContent, S as Scripts, d as createFileRoute, l as lazyRouteComponent, e as useNavigate } from "../_libs/tanstack__react-router.mjs";
import { Q as notFound, S as redirect } from "../_libs/tanstack__router-core.mjs";
import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { s as supabase } from "./client-CTpR3cC5.mjs";
import { T as Toaster$1, t as toast } from "../_libs/sonner.mjs";
import { M as Menu, S as Search, X, I as Instagram, F as Facebook, Y as Youtube, U as User, H as Heart, a as ShoppingBag } from "../_libs/lucide-react.mjs";
import { o as objectType, s as stringType } from "../_libs/zod.mjs";
import "../_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "node:stream";
import "../_libs/isbot.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
import "../_libs/supabase__supabase-js.mjs";
import "../_libs/supabase__postgrest-js.mjs";
import "../_libs/supabase__realtime-js.mjs";
import "../_libs/supabase__phoenix.mjs";
import "../_libs/supabase__storage-js.mjs";
import "../_libs/iceberg-js.mjs";
import "../_libs/supabase__auth-js.mjs";
import "tslib";
import "../_libs/supabase__functions-js.mjs";
const appCss = "/assets/styles-Bc09iArf.css";
function reportLovableError(error, context = {}) {
  if (typeof window === "undefined") return;
  window.__lovableEvents?.captureException?.(
    error,
    {
      source: "react_error_boundary",
      route: window.location.pathname,
      ...context
    },
    {
      mechanism: "react_error_boundary",
      handled: false,
      severity: "error"
    }
  );
}
const Ctx = reactExports.createContext({
  user: null,
  session: null,
  loading: true,
  roles: [],
  signOut: async () => {
  }
});
function AuthProvider({ children }) {
  const [session, setSession] = reactExports.useState(null);
  const [loading, setLoading] = reactExports.useState(true);
  const qc = useQueryClient();
  reactExports.useEffect(() => {
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => {
      setSession(s);
      qc.invalidateQueries();
    });
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setLoading(false);
    });
    return () => sub.subscription.unsubscribe();
  }, [qc]);
  const { data: roles = [] } = useQuery({
    queryKey: ["roles", session?.user.id],
    enabled: !!session?.user.id,
    queryFn: async () => {
      const { data } = await supabase.from("user_roles").select("role").eq("user_id", session.user.id);
      return data?.map((r) => r.role) ?? [];
    }
  });
  const signOut = async () => {
    await supabase.auth.signOut();
    window.location.href = "/";
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Ctx.Provider, { value: { user: session?.user ?? null, session, loading, roles, signOut }, children });
}
const useAuth = () => reactExports.useContext(Ctx);
function useCart() {
  const { user } = useAuth();
  const qc = useQueryClient();
  const query = useQuery({
    queryKey: ["cart", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data, error } = await supabase.from("cart_items").select(
        "id, product_id, quantity, size, color, product:product_id (id, name, images, price, discount_price, vendor_id, vendor_role, stock)"
      ).order("created_at", { ascending: false });
      if (error) throw error;
      return data || [];
    }
  });
  const add = useMutation({
    mutationFn: async (v) => {
      if (!user) throw new Error("Please sign in");
      const { error } = await supabase.from("cart_items").upsert(
        {
          user_id: user.id,
          product_id: v.product_id,
          quantity: v.quantity ?? 1,
          size: v.size ?? null,
          color: v.color ?? null
        },
        { onConflict: "user_id,product_id,size,color" }
      );
      if (error) throw error;
    },
    onSuccess: () => {
      toast.success("Added to bag");
      qc.invalidateQueries({ queryKey: ["cart"] });
    },
    onError: (e) => toast.error(e.message ?? "Could not add")
  });
  const updateQty = useMutation({
    mutationFn: async (v) => {
      const { error } = await supabase.from("cart_items").update({ quantity: v.quantity }).eq("id", v.id);
      if (error) throw error;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["cart"] })
  });
  const remove = useMutation({
    mutationFn: async (id) => {
      const { error } = await supabase.from("cart_items").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["cart"] })
  });
  const clear = useMutation({
    mutationFn: async () => {
      if (!user) return;
      const { error } = await supabase.from("cart_items").delete().eq("user_id", user.id);
      if (error) throw error;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["cart"] })
  });
  return { ...query, items: query.data || [], add, updateQty, remove, clear };
}
function useWishlist() {
  const { user } = useAuth();
  const qc = useQueryClient();
  const query = useQuery({
    queryKey: ["wishlist", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data } = await supabase.from("wishlist").select("*").order("created_at", { ascending: false });
      return data || [];
    }
  });
  const toggle = useMutation({
    mutationFn: async (v) => {
      if (!user) throw new Error("Please sign in to use wishlist");
      const existing = (query.data || []).find(
        (w) => w.item_type === v.item_type && w.item_id === v.item_id
      );
      if (existing) {
        const { error: error2 } = await supabase.from("wishlist").delete().eq("id", existing.id);
        if (error2) throw error2;
        return "removed";
      }
      const { error } = await supabase.from("wishlist").insert({
        user_id: user.id,
        item_type: v.item_type,
        item_id: v.item_id,
        item_name: v.item_name,
        item_image: v.item_image,
        item_price: v.item_price
      });
      if (error) throw error;
      return "added";
    },
    onSuccess: (r) => {
      qc.invalidateQueries({ queryKey: ["wishlist"] });
      toast.success(r === "added" ? "Added to wishlist" : "Removed");
    },
    onError: (e) => toast.error(e.message)
  });
  const has = (item_type, item_id) => !!(query.data || []).find((w) => w.item_type === item_type && w.item_id === item_id);
  return { items: query.data || [], toggle, has, isLoading: query.isLoading };
}
const nav = [
  { to: "/signature", label: "Home" },
  { to: "/shop", label: "Shop" },
  { to: "/boutiques", label: "Boutiques" },
  { to: "/artists", label: "Artists" },
  { to: "/stores", label: "Wholesale" },
  { to: "/offers", label: "Manufacture" },
  { to: "/signature", label: "MEYU Signature" }
];
function Header() {
  const [open, setOpen] = reactExports.useState(false);
  const [searchOpen, setSearchOpen] = reactExports.useState(false);
  const [q, setQ] = reactExports.useState("");
  const navigate = useNavigate();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-xl", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hairline" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-luxe flex h-16 items-center justify-between gap-6 md:h-20", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          "aria-label": "Menu",
          className: "md:hidden text-foreground/80",
          onClick: () => setOpen((v) => !v),
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Menu, { className: "h-5 w-5" })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/signature", className: "flex items-baseline gap-2 mx-auto md:mx-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-[2.05rem] md:text-[2.6rem] font-bold tracking-luxe text-gold-gradient leading-none drop-shadow-[0_1px_8px_rgba(201,161,74,0.35)]", children: "MEYU" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-sm md:text-base font-semibold tracking-luxe text-muted-foreground", children: "Signature" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("nav", { className: "hidden lg:flex items-center gap-6 text-xs tracking-luxe text-foreground/70", children: nav.map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        Link,
        {
          to: n.to,
          className: "hover:text-gold transition-colors",
          activeProps: { className: "text-gold" },
          activeOptions: { exact: n.to === "/" },
          children: n.label
        },
        n.to
      )) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(AuthControls, { onSearch: () => setSearchOpen(true) })
    ] }),
    searchOpen && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-t border-gold/20 bg-background/95", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "form",
      {
        className: "container-luxe py-4 flex items-center gap-3",
        onSubmit: (e) => {
          e.preventDefault();
          if (q.trim()) {
            navigate({ to: "/search", search: { q: q.trim() } });
            setSearchOpen(false);
          }
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "h-4 w-4 text-gold" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              autoFocus: true,
              value: q,
              onChange: (e) => setQ(e.target.value),
              placeholder: "Search couture, boutiques, artists…",
              className: "flex-1 bg-transparent text-sm focus:outline-none placeholder:text-muted-foreground"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => setSearchOpen(false),
              "aria-label": "Close",
              className: "text-muted-foreground hover:text-gold",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-4 w-4" })
            }
          )
        ]
      }
    ) }),
    open && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:hidden border-t border-border/60 bg-background/95", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("nav", { className: "container-luxe py-4 flex flex-col gap-3 text-sm tracking-luxe", children: [
      nav.map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        Link,
        {
          to: n.to,
          onClick: () => setOpen(false),
          className: "py-1.5 text-foreground/80 hover:text-gold",
          children: n.label
        },
        n.to
      )),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Link,
        {
          to: "/wishlist",
          onClick: () => setOpen(false),
          className: "py-1.5 text-foreground/80 hover:text-gold",
          children: "Wishlist"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Link,
        {
          to: "/account",
          onClick: () => setOpen(false),
          className: "py-1.5 text-foreground/80 hover:text-gold",
          children: "Account"
        }
      )
    ] }) })
  ] });
}
function AuthControls({ onSearch }) {
  const { user } = useAuth();
  const cart = useCart();
  const wishlist = useWishlist();
  const cartCount = cart.items.reduce((s, i) => s + i.quantity, 0);
  const wishCount = wishlist.items.length;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 md:gap-5 text-foreground/80", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("button", { "aria-label": "Search", onClick: onSearch, className: "hover:text-gold transition", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "h-[18px] w-[18px]" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Link,
      {
        to: user ? "/account" : "/auth",
        "aria-label": "Account",
        className: "hover:text-gold transition hidden md:inline-flex",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "h-[18px] w-[18px]" })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Link,
      {
        to: "/wishlist",
        "aria-label": "Wishlist",
        className: "hover:text-gold transition hidden md:inline-flex relative",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Heart, { className: "h-[18px] w-[18px]" }),
          wishCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute -top-2 -right-2 h-4 min-w-4 px-1 rounded-full bg-gold text-[10px] font-medium text-ink grid place-items-center", children: wishCount })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/cart", className: "hover:text-gold transition relative", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { className: "h-[18px] w-[18px]" }),
      cartCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute -top-2 -right-2 h-4 min-w-4 px-1 rounded-full bg-gold text-[10px] font-medium text-ink grid place-items-center", children: cartCount })
    ] })
  ] });
}
function Footer() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("footer", { className: "mt-32 border-t border-border/60 bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hairline" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-luxe py-16 grid gap-10 md:grid-cols-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "md:col-span-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-2xl tracking-luxe text-gold-gradient", children: "MEYU" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-sm text-muted-foreground leading-relaxed", children: "India's premier luxury marketplace for boutique couture and artisan beauty." }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-5 flex gap-4 text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "#", "aria-label": "Instagram", className: "hover:text-gold", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Instagram, { className: "h-4 w-4" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "#", "aria-label": "Facebook", className: "hover:text-gold", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Facebook, { className: "h-4 w-4" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "#", "aria-label": "YouTube", className: "hover:text-gold", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Youtube, { className: "h-4 w-4" }) })
        ] })
      ] }),
      [
        {
          title: "Shop",
          links: [
            ["All Products", "/shop"],
            ["Boutiques", "/boutiques"],
            ["Stores", "/stores"],
            ["Offers", "/offers"]
          ]
        },
        {
          title: "Beauty",
          links: [
            ["Makeup Artists", "/artists"],
            ["Wishlist", "/wishlist"],
            ["My Account", "/account"],
            ["Journal", "/journal"]
          ]
        },
        {
          title: "Atelier",
          links: [
            ["About", "/about"],
            ["Contact", "/contact"],
            ["Help Center", "/help"],
            ["Privacy", "/privacy"],
            ["Terms", "/terms"],
            ["Refund Policy", "/refund"]
          ]
        }
      ].map((col) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-luxe text-gold mb-4", children: col.title }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2.5 text-sm text-foreground/75", children: col.links.map(([label, to]) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to, className: "hover:text-gold transition", children: label }) }, label)) })
      ] }, col.title))
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-t border-border/60", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-luxe py-5 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-muted-foreground", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
        "© ",
        (/* @__PURE__ */ new Date()).getFullYear(),
        " MEYU Signature. All rights reserved."
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "tracking-luxe", children: "Crafted in India · Worldwide shipping" })
    ] }) })
  ] });
}
const Toaster = ({ ...props }) => {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Toaster$1,
    {
      className: "toaster group",
      toastOptions: {
        classNames: {
          toast: "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
          description: "group-[.toast]:text-muted-foreground",
          actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
          cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground"
        }
      },
      ...props
    }
  );
};
function NotFoundComponent() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-screen items-center justify-center bg-background px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs tracking-luxe text-gold", children: "Lost in the atelier" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "mt-4 font-display text-7xl text-gold-gradient", children: "404" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-sm text-muted-foreground", children: "The page you're looking for has been moved or no longer exists." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Link,
      {
        to: "/",
        className: "mt-8 inline-flex items-center justify-center bg-gold-gradient px-6 py-3 text-xs tracking-luxe text-ink hover:opacity-90 transition",
        children: "Return Home"
      }
    )
  ] }) });
}
function ErrorComponent({ error, reset }) {
  console.error(error);
  const router2 = useRouter();
  reactExports.useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-screen items-center justify-center bg-background px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl text-gold-gradient", children: "Something went wrong" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-sm text-muted-foreground", children: "We've noted the issue. Please try again or head home." }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 flex flex-wrap justify-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          onClick: () => {
            router2.invalidate();
            reset();
          },
          className: "bg-gold-gradient px-5 py-2.5 text-xs tracking-luxe text-ink",
          children: "Try again"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "/", className: "border border-gold/40 px-5 py-2.5 text-xs tracking-luxe text-gold", children: "Go home" })
    ] })
  ] }) });
}
const Route$1M = createRootRouteWithContext()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "MEYU Signature — Luxury Boutiques & Makeup Artists" },
      {
        name: "description",
        content: "India's premier luxury marketplace connecting you with curated boutiques and master makeup artists."
      },
      { name: "theme-color", content: "#0a0908" },
      { property: "og:title", content: "MEYU Signature" },
      {
        property: "og:description",
        content: "Luxury boutiques and master makeup artists, curated."
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" }
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=Inter:wght@300;400;500;600&display=swap"
      }
    ]
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent
});
function RootShell({ children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("html", { lang: "en", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("head", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(HeadContent, {}) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("body", { children: [
      children,
      /* @__PURE__ */ jsxRuntimeExports.jsx(Scripts, {})
    ] })
  ] });
}
function RootComponent() {
  const { queryClient } = Route$1M.useRouteContext();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isPortal = pathname === "/" || pathname === "/group";
  return /* @__PURE__ */ jsxRuntimeExports.jsx(QueryClientProvider, { client: queryClient, children: /* @__PURE__ */ jsxRuntimeExports.jsx(AuthProvider, { children: isPortal ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Outlet, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Toaster, {})
  ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex min-h-screen flex-col bg-background text-foreground", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Header, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx("main", { className: "flex-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Outlet, {}) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Footer, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Toaster, {})
  ] }) }) });
}
const $$splitComponentImporter$1L = () => import("./wishlist-h7XW9nsU.mjs");
const Route$1L = createFileRoute("/wishlist")({
  head: () => ({
    meta: [{
      title: "Wishlist — MEYU Signature"
    }, {
      name: "description",
      content: "Your saved couture and artisans."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$1L, "component")
});
const $$splitComponentImporter$1K = () => import("./terms-TsXh8za3.mjs");
const Route$1K = createFileRoute("/terms")({
  head: () => ({
    meta: [{
      title: "Terms & Conditions — MEYU Signature"
    }, {
      name: "description",
      content: "Terms & Conditions for MEYU Signature."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$1K, "component")
});
const $$splitComponentImporter$1J = () => import("./stores-BaCIn8KQ.mjs");
const Route$1J = createFileRoute("/stores")({
  head: () => ({
    meta: [{
      title: "Stores — MEYU Signature"
    }, {
      name: "description",
      content: "Browse premium marketplace stores curated for the MEYU patron."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$1J, "component")
});
const $$splitComponentImporter$1I = () => import("./signature-CcuyXPlN.mjs");
const Route$1I = createFileRoute("/signature")({
  head: () => ({
    meta: [{
      title: "MEYU Signature — Luxury Couture & Master Makeup Artists"
    }, {
      name: "description",
      content: "Discover handpicked boutique couture and India's most sought-after makeup artists, all in one luxurious destination."
    }, {
      property: "og:title",
      content: "MEYU Signature"
    }, {
      property: "og:description",
      content: "Luxury couture & makeup artists, curated."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$1I, "component")
});
const $$splitComponentImporter$1H = () => import("./shopping-DeZakw33.mjs");
const Route$1H = createFileRoute("/shopping")({
  head: () => ({
    meta: [{
      title: "MEYU Shopping — Curated Marketplace"
    }, {
      name: "description",
      content: "MEYU Shopping — a curated destination for lifestyle, accessories, home and signature collections."
    }, {
      property: "og:title",
      content: "MEYU Shopping"
    }, {
      property: "og:description",
      content: "A curated MEYU marketplace experience."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$1H, "component")
});
const $$splitComponentImporter$1G = () => import("./shop-D7lZIU2P.mjs");
const Route$1G = createFileRoute("/shop")({
  head: () => ({
    meta: [{
      title: "Shop Couture & Beauty — MEYU Signature"
    }, {
      name: "description",
      content: "Discover curated luxury Indian couture, jewelry, and beauty essentials."
    }, {
      property: "og:title",
      content: "Shop — MEYU Signature"
    }, {
      property: "og:description",
      content: "Premium Indian couture marketplace."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$1G, "component")
});
const $$splitComponentImporter$1F = () => import("./search-CdRzGww1.mjs");
const searchSchema = objectType({
  q: stringType().optional().default("")
});
const Route$1F = createFileRoute("/search")({
  validateSearch: searchSchema,
  head: () => ({
    meta: [{
      title: "Search — MEYU Signature"
    }, {
      name: "description",
      content: "Search products, boutiques, artists, and stores."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$1F, "component")
});
const $$splitComponentImporter$1E = () => import("./reset-password-k-8RgALS.mjs");
const Route$1E = createFileRoute("/reset-password")({
  head: () => ({
    meta: [{
      title: "Reset Password · MEYU Signature"
    }, {
      name: "description",
      content: "Set a new password for your MEYU Signature account."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$1E, "component")
});
const $$splitComponentImporter$1D = () => import("./refund-14MbAP5U.mjs");
const Route$1D = createFileRoute("/refund")({
  head: () => ({
    meta: [{
      title: "Refund Policy — MEYU Signature"
    }, {
      name: "description",
      content: "Refund Policy for MEYU Signature."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$1D, "component")
});
const $$splitComponentImporter$1C = () => import("./privacy-DI2J_MYB.mjs");
const Route$1C = createFileRoute("/privacy")({
  head: () => ({
    meta: [{
      title: "Privacy Policy — MEYU Signature"
    }, {
      name: "description",
      content: "Privacy Policy for MEYU Signature."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$1C, "component")
});
const $$splitComponentImporter$1B = () => import("./offers-0Ok8mRes.mjs");
const Route$1B = createFileRoute("/offers")({
  head: () => ({
    meta: [{
      title: "Offers — MEYU Signature"
    }, {
      name: "description",
      content: "Limited-time edits and flash drops."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$1B, "component")
});
const $$splitComponentImporter$1A = () => import("./journal-DqWz_zvE.mjs");
const Route$1A = createFileRoute("/journal")({
  head: () => ({
    meta: [{
      title: "Journal — MEYU Signature"
    }, {
      name: "description",
      content: "Editorials, interviews and atelier stories from MEYU Signature."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$1A, "component")
});
const $$splitComponentImporter$1z = () => import("./help-B6z6_8A8.mjs");
const Route$1z = createFileRoute("/help")({
  head: () => ({
    meta: [{
      title: "Help Center — MEYU Signature"
    }, {
      name: "description",
      content: "Answers to common questions."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$1z, "component")
});
const $$splitComponentImporter$1y = () => import("./group-GrbSOYxr.mjs");
const Route$1y = createFileRoute("/group")({
  head: () => ({
    meta: [{
      title: "MEYU Group — One Brand. Multiple Experiences."
    }, {
      name: "description",
      content: "MEYU Group is a premium conglomerate spanning fashion, transport, travel and future ventures."
    }, {
      property: "og:title",
      content: "MEYU Group"
    }, {
      property: "og:description",
      content: "Fashion, Beauty, Transport, Holidays and Future Innovations."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$1y, "component")
});
const $$splitComponentImporter$1x = () => import("./contact-6Vyj45fz.mjs");
const Route$1x = createFileRoute("/contact")({
  head: () => ({
    meta: [{
      title: "Contact — MEYU Signature"
    }, {
      name: "description",
      content: "Reach our concierge team."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$1x, "component")
});
const $$splitComponentImporter$1w = () => import("./checkout-1zvQTAPo.mjs");
const Route$1w = createFileRoute("/checkout")({
  head: () => ({
    meta: [{
      title: "Checkout — MEYU Signature"
    }, {
      name: "description",
      content: "Secure checkout for your luxury order."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$1w, "component")
});
const $$splitComponentImporter$1v = () => import("./cart-iOcIOI5t.mjs");
const Route$1v = createFileRoute("/cart")({
  head: () => ({
    meta: [{
      title: "Your Bag — MEYU Signature"
    }, {
      name: "description",
      content: "Review your selected couture pieces and proceed to checkout."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$1v, "component")
});
const $$splitComponentImporter$1u = () => import("./boutiques-OYTl9woX.mjs");
const Route$1u = createFileRoute("/boutiques")({
  head: () => ({
    meta: [{
      title: "Boutiques — MEYU Signature"
    }, {
      name: "description",
      content: "Discover handpicked luxury Indian couture from MEYU's vetted boutique partners."
    }, {
      property: "og:title",
      content: "Boutiques — MEYU Signature"
    }, {
      property: "og:description",
      content: "Luxury couture from India's finest boutiques."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$1u, "component")
});
const $$splitComponentImporter$1t = () => import("./auth-UX6MibYG.mjs");
const Route$1t = createFileRoute("/auth")({
  head: () => ({
    meta: [{
      title: "Sign In · MEYU Signature"
    }, {
      name: "description",
      content: "Access your MEYU Signature account — Customer, Boutique, Makeup Artist, Seller or Admin."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$1t, "component")
});
const $$splitComponentImporter$1s = () => import("./artists-D-51NtU9.mjs");
const Route$1s = createFileRoute("/artists")({
  head: () => ({
    meta: [{
      title: "Makeup Artists — MEYU Signature"
    }, {
      name: "description",
      content: "Book India's most sought-after makeup artists for bridal, editorial, and special occasions."
    }, {
      property: "og:title",
      content: "Master Makeup Artists"
    }, {
      property: "og:description",
      content: "India's top MUAs, vetted and bookable on MEYU Signature."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$1s, "component")
});
const $$splitComponentImporter$1r = () => import("./about-R17-nUr9.mjs");
const Route$1r = createFileRoute("/about")({
  head: () => ({
    meta: [{
      title: "About — MEYU Signature"
    }, {
      name: "description",
      content: "MEYU Signature is India's premier luxury marketplace for couture and master artistry."
    }, {
      property: "og:title",
      content: "About MEYU Signature"
    }, {
      property: "og:description",
      content: "Curated luxury — boutiques, ateliers, and master makeup artists."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$1r, "component")
});
const $$splitComponentImporter$1q = () => import("./route-BFsOu0JM.mjs");
const Route$1q = createFileRoute("/_authenticated")({
  ssr: false,
  beforeLoad: async () => {
    const {
      data,
      error
    } = await supabase.auth.getUser();
    if (error || !data.user) {
      throw redirect({
        to: "/auth"
      });
    }
    return {
      user: data.user
    };
  },
  component: lazyRouteComponent($$splitComponentImporter$1q, "component")
});
const $$splitComponentImporter$1p = () => import("./index-GrbSOYxr.mjs");
const Route$1p = createFileRoute("/")({
  head: () => ({
    meta: [{
      title: "MEYU Group — One Brand. Multiple Experiences."
    }, {
      name: "description",
      content: "MEYU Group is a premium conglomerate spanning fashion, beauty, transport, travel and future ventures."
    }, {
      property: "og:title",
      content: "MEYU Group — One Brand. Multiple Experiences."
    }, {
      property: "og:description",
      content: "Fashion, Beauty, Transport, Holidays and Future Innovations."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$1p, "component")
});
const bridal = "/assets/cat-bridal-C-i0fL6V.jpg";
const saree = "/assets/cat-saree-CqJZob1z.jpg";
const kurti = "/assets/cat-kurti-CRvriBsi.jpg";
const lehenga = "/assets/cat-lehenga-dpKclaTY.jpg";
const fallbackImg = (cat) => {
  const c = (cat || "").toLowerCase();
  if (c.includes("bridal")) return bridal;
  if (c.includes("lehenga")) return lehenga;
  if (c.includes("kurti")) return kurti;
  return saree;
};
const formatPrice = (n) => "₹" + Math.round(n).toLocaleString("en-IN");
async function fetchVendorMap(ids) {
  if (!ids.length) return /* @__PURE__ */ new Map();
  const { data } = await supabase.from("vendor_applications").select("user_id, role, business_name, city, description").in("user_id", ids).eq("status", "approved");
  const m = /* @__PURE__ */ new Map();
  (data || []).forEach((v) => m.set(v.user_id, v));
  return m;
}
function mapProduct(p, vendor) {
  const price = Number(p.discount_price ?? p.price);
  const mrp = Number(p.price);
  return {
    id: p.id,
    name: p.name,
    vendor_id: p.vendor_id,
    vendor_role: p.vendor_role,
    vendor_name: vendor?.business_name || (p.vendor_role === "boutique" ? "Atelier" : "MEYU Store"),
    price,
    mrp,
    image: p.images && p.images[0] || fallbackImg(p.category),
    images: p.images && p.images.length ? p.images : [fallbackImg(p.category)],
    category: p.category,
    description: p.description,
    sizes: p.sizes || [],
    colors: p.colors || [],
    stock: p.stock,
    badge: p.featured ? "Featured" : void 0
  };
}
async function fetchProducts(opts = {}) {
  let q = supabase.from("products").select(
    "id, name, vendor_id, vendor_role, price, discount_price, category, images, stock, sizes, colors, featured, description"
  ).eq("status", "active").eq("published", true).eq("admin_status", "approved");
  if (opts.vendorRole) q = q.eq("vendor_role", opts.vendorRole);
  if (opts.vendorId) q = q.eq("vendor_id", opts.vendorId);
  if (opts.featured) q = q.eq("featured", true);
  if (opts.category) q = q.ilike("category", opts.category);
  if (opts.search) q = q.ilike("name", `%${opts.search}%`);
  q = q.order("created_at", { ascending: false }).limit(opts.limit ?? 60);
  const { data, error } = await q;
  if (error) throw error;
  const vendorIds = Array.from(new Set((data || []).map((d) => d.vendor_id)));
  const vmap = await fetchVendorMap(vendorIds);
  return (data || []).map((p) => mapProduct(p, vmap.get(p.vendor_id)));
}
async function fetchProductById(id) {
  const { data } = await supabase.from("products").select(
    "id, name, vendor_id, vendor_role, price, discount_price, category, images, stock, sizes, colors, featured, description"
  ).eq("id", id).maybeSingle();
  if (!data) return null;
  const vmap = await fetchVendorMap([data.vendor_id]);
  return mapProduct(data, vmap.get(data.vendor_id));
}
async function fetchVendors(role) {
  const { data } = await supabase.from("vendor_directory").select("user_id, role, business_name, city, description").eq("role", role);
  return data || [];
}
async function fetchVendorById(id) {
  const { data } = await supabase.from("vendor_directory").select("user_id, role, business_name, city, description").eq("user_id", id).maybeSingle();
  return data;
}
async function fetchArtists() {
  const { data: profiles } = await supabase.from("artist_profiles").select(
    "user_id, display_name, bio, city, experience_years, profile_image, banner_image, specializations"
  );
  if (!profiles?.length) return [];
  const ids = profiles.map((p) => p.user_id);
  const { data: approved } = await supabase.from("vendor_directory").select("user_id, business_name").in("user_id", ids).eq("role", "artist");
  const okIds = new Set((approved || []).map((a) => a.user_id));
  const nameMap = new Map((approved || []).map((a) => [a.user_id, a.business_name]));
  return profiles.filter((p) => okIds.has(p.user_id)).map((p) => ({
    ...p,
    display_name: p.display_name || nameMap.get(p.user_id) || "Artist"
  }));
}
async function fetchArtistById(id) {
  const { data: profile } = await supabase.from("artist_profiles").select("*").eq("user_id", id).maybeSingle();
  const { data: packages } = await supabase.from("service_packages").select("*").eq("artist_id", id).eq("status", "active").order("price", { ascending: true });
  return {
    profile,
    packages: packages || []
  };
}
const $$splitComponentImporter$1o = () => import("./stores._id-DFT45QO5.mjs");
const $$splitNotFoundComponentImporter$3 = () => import("./stores._id-gAVnvVbj.mjs");
const Route$1o = createFileRoute("/stores/$id")({
  loader: async ({
    params
  }) => {
    const vendor = await fetchVendorById(params.id);
    if (!vendor) throw notFound();
    return {
      vendor
    };
  },
  head: ({
    loaderData
  }) => ({
    meta: loaderData ? [{
      title: `${loaderData.vendor.business_name} — MEYU Signature`
    }, {
      name: "description",
      content: loaderData.vendor.description || `Shop from ${loaderData.vendor.business_name}.`
    }] : []
  }),
  notFoundComponent: lazyRouteComponent($$splitNotFoundComponentImporter$3, "notFoundComponent"),
  component: lazyRouteComponent($$splitComponentImporter$1o, "component")
});
const $$splitComponentImporter$1n = () => import("./products._id-Kw6wMhQi.mjs");
const $$splitErrorComponentImporter$1 = () => import("./products._id-BUvhop23.mjs");
const $$splitNotFoundComponentImporter$2 = () => import("./products._id-qvGdh0Be.mjs");
const Route$1n = createFileRoute("/products/$id")({
  loader: async ({
    params
  }) => {
    const product = await fetchProductById(params.id);
    if (!product) throw notFound();
    return {
      product
    };
  },
  head: ({
    loaderData
  }) => ({
    meta: loaderData ? [{
      title: `${loaderData.product.name} — ${loaderData.product.vendor_name}`
    }, {
      name: "description",
      content: `${loaderData.product.name} by ${loaderData.product.vendor_name}. Luxury couture on MEYU Signature.`
    }, {
      property: "og:title",
      content: loaderData.product.name
    }, {
      property: "og:description",
      content: `Curated luxury from ${loaderData.product.vendor_name}.`
    }, {
      property: "og:image",
      content: loaderData.product.image
    }] : []
  }),
  notFoundComponent: lazyRouteComponent($$splitNotFoundComponentImporter$2, "notFoundComponent"),
  errorComponent: lazyRouteComponent($$splitErrorComponentImporter$1, "errorComponent"),
  component: lazyRouteComponent($$splitComponentImporter$1n, "component")
});
const $$splitComponentImporter$1m = () => import("./boutiques._id-_nbgMkr0.mjs");
const $$splitNotFoundComponentImporter$1 = () => import("./boutiques._id-BMtY3Y7q.mjs");
const Route$1m = createFileRoute("/boutiques/$id")({
  loader: async ({
    params
  }) => {
    const vendor = await fetchVendorById(params.id);
    if (!vendor) throw notFound();
    return {
      vendor
    };
  },
  head: ({
    loaderData
  }) => ({
    meta: loaderData ? [{
      title: `${loaderData.vendor.business_name} — MEYU Signature`
    }, {
      name: "description",
      content: loaderData.vendor.description || `Discover couture from ${loaderData.vendor.business_name}.`
    }] : []
  }),
  notFoundComponent: lazyRouteComponent($$splitNotFoundComponentImporter$1, "notFoundComponent"),
  component: lazyRouteComponent($$splitComponentImporter$1m, "component")
});
const a1 = "/assets/artist-1-DAecZNaq.jpg";
const $$splitComponentImporter$1l = () => import("./artists._id-8dbYKJ4p.mjs");
const $$splitErrorComponentImporter = () => import("./artists._id-Cq1wzE70.mjs");
const $$splitNotFoundComponentImporter = () => import("./artists._id-BoXnmyN_.mjs");
const Route$1l = createFileRoute("/artists/$id")({
  loader: async ({
    params
  }) => {
    const data = await fetchArtistById(params.id);
    if (!data.profile) throw notFound();
    return data;
  },
  head: ({
    loaderData
  }) => ({
    meta: loaderData?.profile ? [{
      title: `${loaderData.profile.display_name} — Makeup Artist`
    }, {
      name: "description",
      content: loaderData.profile.bio || `Book ${loaderData.profile.display_name} on MEYU Signature.`
    }, {
      property: "og:title",
      content: loaderData.profile.display_name
    }, {
      property: "og:description",
      content: loaderData.profile.bio || ""
    }, {
      property: "og:image",
      content: loaderData.profile.profile_image || a1
    }] : []
  }),
  notFoundComponent: lazyRouteComponent($$splitNotFoundComponentImporter, "notFoundComponent"),
  errorComponent: lazyRouteComponent($$splitErrorComponentImporter, "errorComponent"),
  component: lazyRouteComponent($$splitComponentImporter$1l, "component")
});
const $$splitComponentImporter$1k = () => import("./seller-DRQUmYoq.mjs");
const Route$1k = createFileRoute("/_authenticated/seller")({
  beforeLoad: async () => {
    const {
      data: u
    } = await supabase.auth.getUser();
    if (!u.user) throw redirect({
      to: "/auth"
    });
    const {
      data: app
    } = await supabase.from("vendor_applications").select("status").eq("user_id", u.user.id).eq("role", "seller").maybeSingle();
    if (!app) throw redirect({
      to: "/apply/$role",
      params: {
        role: "seller"
      }
    });
    if (app.status !== "approved") throw redirect({
      to: "/pending"
    });
  },
  component: lazyRouteComponent($$splitComponentImporter$1k, "component")
});
const $$splitComponentImporter$1j = () => import("./pending-oFDWAJ9t.mjs");
const Route$1j = createFileRoute("/_authenticated/pending")({
  component: lazyRouteComponent($$splitComponentImporter$1j, "component")
});
const $$splitComponentImporter$1i = () => import("./group-admin-C8CuVoXJ.mjs");
const Route$1i = createFileRoute("/_authenticated/group-admin")({
  beforeLoad: async () => {
    const {
      data: u
    } = await supabase.auth.getUser();
    if (!u.user) throw redirect({
      to: "/auth"
    });
    const {
      data: roles
    } = await supabase.from("user_roles").select("role").eq("user_id", u.user.id);
    if (!roles?.some((r) => r.role === "admin")) {
      throw redirect({
        to: "/account"
      });
    }
  },
  component: lazyRouteComponent($$splitComponentImporter$1i, "component")
});
const $$splitComponentImporter$1h = () => import("./dashboard-xuTaBvZE.mjs");
const Route$1h = createFileRoute("/_authenticated/dashboard")({
  component: lazyRouteComponent($$splitComponentImporter$1h, "component")
});
const $$splitComponentImporter$1g = () => import("./customer-BxT0GLOC.mjs");
const Route$1g = createFileRoute("/_authenticated/customer")({
  component: lazyRouteComponent($$splitComponentImporter$1g, "component")
});
const $$splitComponentImporter$1f = () => import("./boutique-C6AzExXJ.mjs");
const Route$1f = createFileRoute("/_authenticated/boutique")({
  beforeLoad: async () => {
    const {
      data: u
    } = await supabase.auth.getUser();
    if (!u.user) throw redirect({
      to: "/auth"
    });
    const {
      data: app
    } = await supabase.from("vendor_applications").select("status").eq("user_id", u.user.id).eq("role", "boutique").maybeSingle();
    if (!app) throw redirect({
      to: "/apply/$role",
      params: {
        role: "boutique"
      }
    });
    if (app.status !== "approved") throw redirect({
      to: "/pending"
    });
  },
  component: lazyRouteComponent($$splitComponentImporter$1f, "component")
});
const $$splitComponentImporter$1e = () => import("./artist-BeysDgrm.mjs");
const Route$1e = createFileRoute("/_authenticated/artist")({
  beforeLoad: async () => {
    const {
      data: u
    } = await supabase.auth.getUser();
    if (!u.user) throw redirect({
      to: "/auth"
    });
    const {
      data: app
    } = await supabase.from("vendor_applications").select("status").eq("user_id", u.user.id).eq("role", "artist").maybeSingle();
    if (!app) throw redirect({
      to: "/apply/$role",
      params: {
        role: "artist"
      }
    });
    if (app.status !== "approved") throw redirect({
      to: "/pending"
    });
  },
  component: lazyRouteComponent($$splitComponentImporter$1e, "component")
});
const $$splitComponentImporter$1d = () => import("./admin-C-pJ7B6f.mjs");
const Route$1d = createFileRoute("/_authenticated/admin")({
  beforeLoad: async () => {
    const {
      data: u
    } = await supabase.auth.getUser();
    if (!u.user) throw redirect({
      to: "/auth"
    });
    const {
      data: roles
    } = await supabase.from("user_roles").select("role").eq("user_id", u.user.id);
    if (!roles?.some((r) => r.role === "admin")) {
      throw redirect({
        to: "/account"
      });
    }
  },
  component: lazyRouteComponent($$splitComponentImporter$1d, "component")
});
const $$splitComponentImporter$1c = () => import("./account-BRlStoxD.mjs");
const Route$1c = createFileRoute("/_authenticated/account")({
  component: lazyRouteComponent($$splitComponentImporter$1c, "component")
});
function StatusBadge({
  status
}) {
  const map = {
    submitted: "text-gold border-gold/40",
    pending_review: "text-gold border-gold/40",
    under_verification: "text-gold border-gold/40",
    approved: "text-emerald-400 border-emerald-400/40",
    rejected: "text-destructive border-destructive/40",
    suspended: "text-destructive border-destructive/40",
    draft: "text-muted-foreground border-border/60"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `tracking-luxe border px-2 py-1 ${map[status] ?? "text-muted-foreground border-border/60"}`, children: status.replace(/_/g, " ") });
}
const $$splitComponentImporter$1b = () => import("./seller.index-B1Jpeiy3.mjs");
const Route$1b = createFileRoute("/_authenticated/seller/")({
  component: lazyRouteComponent($$splitComponentImporter$1b, "component")
});
const $$splitComponentImporter$1a = () => import("./customer.index-B4-qG6ff.mjs");
const Route$1a = createFileRoute("/_authenticated/customer/")({
  component: lazyRouteComponent($$splitComponentImporter$1a, "component")
});
const $$splitComponentImporter$19 = () => import("./boutique.index-BRmVMugs.mjs");
const Route$19 = createFileRoute("/_authenticated/boutique/")({
  component: lazyRouteComponent($$splitComponentImporter$19, "component")
});
const $$splitComponentImporter$18 = () => import("./artist.index-DrTZJxx6.mjs");
const Route$18 = createFileRoute("/_authenticated/artist/")({
  component: lazyRouteComponent($$splitComponentImporter$18, "component")
});
const $$splitComponentImporter$17 = () => import("./admin.index-Dz4Z1H5i.mjs");
const Route$17 = createFileRoute("/_authenticated/admin/")({
  component: lazyRouteComponent($$splitComponentImporter$17, "component")
});
const $$splitComponentImporter$16 = () => import("./seller.shipping-Cl0svx-C.mjs");
const Route$16 = createFileRoute("/_authenticated/seller/shipping")({
  component: lazyRouteComponent($$splitComponentImporter$16, "component")
});
const $$splitComponentImporter$15 = () => import("./seller.settings-CzQjs2vR.mjs");
const Route$15 = createFileRoute("/_authenticated/seller/settings")({
  component: lazyRouteComponent($$splitComponentImporter$15, "component")
});
const $$splitComponentImporter$14 = () => import("./seller.reviews-DZJhGOoH.mjs");
const Route$14 = createFileRoute("/_authenticated/seller/reviews")({
  component: lazyRouteComponent($$splitComponentImporter$14, "component")
});
const $$splitComponentImporter$13 = () => import("./seller.returns-Bph0YjOy.mjs");
const Route$13 = createFileRoute("/_authenticated/seller/returns")({
  component: lazyRouteComponent($$splitComponentImporter$13, "component")
});
const $$splitComponentImporter$12 = () => import("./seller.profile-D-gfV-mD.mjs");
const Route$12 = createFileRoute("/_authenticated/seller/profile")({
  component: lazyRouteComponent($$splitComponentImporter$12, "component")
});
const $$splitComponentImporter$11 = () => import("./seller.products-DWZMbJgP.mjs");
const Route$11 = createFileRoute("/_authenticated/seller/products")({
  component: lazyRouteComponent($$splitComponentImporter$11, "component")
});
const $$splitComponentImporter$10 = () => import("./seller.orders-DDBw5h5e.mjs");
const Route$10 = createFileRoute("/_authenticated/seller/orders")({
  component: lazyRouteComponent($$splitComponentImporter$10, "component")
});
const $$splitComponentImporter$$ = () => import("./seller.notifications-DS7wpOzT.mjs");
const Route$$ = createFileRoute("/_authenticated/seller/notifications")({
  component: lazyRouteComponent($$splitComponentImporter$$, "component")
});
const $$splitComponentImporter$_ = () => import("./seller.inventory-C5KVMMDr.mjs");
const Route$_ = createFileRoute("/_authenticated/seller/inventory")({
  component: lazyRouteComponent($$splitComponentImporter$_, "component")
});
const $$splitComponentImporter$Z = () => import("./seller.earnings-B8ZTadEa.mjs");
const Route$Z = createFileRoute("/_authenticated/seller/earnings")({
  component: lazyRouteComponent($$splitComponentImporter$Z, "component")
});
const $$splitComponentImporter$Y = () => import("./seller.customers-HIz_0txG.mjs");
const Route$Y = createFileRoute("/_authenticated/seller/customers")({
  component: lazyRouteComponent($$splitComponentImporter$Y, "component")
});
const $$splitComponentImporter$X = () => import("./seller.analytics-BcZVM3IU.mjs");
const Route$X = createFileRoute("/_authenticated/seller/analytics")({
  component: lazyRouteComponent($$splitComponentImporter$X, "component")
});
const $$splitComponentImporter$W = () => import("./group-admin.transport-a1f2YHA7.mjs");
const Route$W = createFileRoute("/_authenticated/group-admin/transport")({
  component: lazyRouteComponent($$splitComponentImporter$W, "component")
});
const $$splitComponentImporter$V = () => import("./group-admin.holidays-Dq58obz7.mjs");
const Route$V = createFileRoute("/_authenticated/group-admin/holidays")({
  component: lazyRouteComponent($$splitComponentImporter$V, "component")
});
const $$splitComponentImporter$U = () => import("./group-admin.audit-BHsvVPAY.mjs");
const Route$U = createFileRoute("/_authenticated/group-admin/audit")({
  component: lazyRouteComponent($$splitComponentImporter$U, "component")
});
const $$splitComponentImporter$T = () => import("./group-admin.applications-DbyrZCr5.mjs");
const Route$T = createFileRoute("/_authenticated/group-admin/applications")({
  beforeLoad: async () => {
    const {
      data: u
    } = await supabase.auth.getUser();
    if (!u.user) throw redirect({
      to: "/auth"
    });
    const {
      data: roles
    } = await supabase.from("user_roles").select("role").eq("user_id", u.user.id);
    if (!roles?.some((r) => r.role === "admin")) throw redirect({
      to: "/account"
    });
  },
  component: lazyRouteComponent($$splitComponentImporter$T, "component")
});
const $$splitComponentImporter$S = () => import("./customer.wishlist-ZtEN0hPj.mjs");
const Route$S = createFileRoute("/_authenticated/customer/wishlist")({
  component: lazyRouteComponent($$splitComponentImporter$S, "component")
});
const $$splitComponentImporter$R = () => import("./customer.wallet-D1gMCvRq.mjs");
const Route$R = createFileRoute("/_authenticated/customer/wallet")({
  component: lazyRouteComponent($$splitComponentImporter$R, "component")
});
const $$splitComponentImporter$Q = () => import("./customer.tracking-CNQY_UX4.mjs");
const search = objectType({
  id: stringType().optional()
});
const Route$Q = createFileRoute("/_authenticated/customer/tracking")({
  validateSearch: search,
  component: lazyRouteComponent($$splitComponentImporter$Q, "component")
});
const $$splitComponentImporter$P = () => import("./customer.support-DSnlYojY.mjs");
const Route$P = createFileRoute("/_authenticated/customer/support")({
  component: lazyRouteComponent($$splitComponentImporter$P, "component")
});
const $$splitComponentImporter$O = () => import("./customer.security-BoeR_V9T.mjs");
const Route$O = createFileRoute("/_authenticated/customer/security")({
  component: lazyRouteComponent($$splitComponentImporter$O, "component")
});
const $$splitComponentImporter$N = () => import("./customer.reviews-ctgzwPwt.mjs");
const Route$N = createFileRoute("/_authenticated/customer/reviews")({
  component: lazyRouteComponent($$splitComponentImporter$N, "component")
});
const $$splitComponentImporter$M = () => import("./customer.profile-DLdiGQiF.mjs");
const Route$M = createFileRoute("/_authenticated/customer/profile")({
  component: lazyRouteComponent($$splitComponentImporter$M, "component")
});
const $$splitComponentImporter$L = () => import("./customer.orders-D4l0l1PZ.mjs");
const Route$L = createFileRoute("/_authenticated/customer/orders")({
  component: lazyRouteComponent($$splitComponentImporter$L, "component")
});
const $$splitComponentImporter$K = () => import("./customer.notifications-B3-20nQC.mjs");
const Route$K = createFileRoute("/_authenticated/customer/notifications")({
  component: lazyRouteComponent($$splitComponentImporter$K, "component")
});
const $$splitComponentImporter$J = () => import("./customer.bookings-DfULeq7Q.mjs");
const Route$J = createFileRoute("/_authenticated/customer/bookings")({
  component: lazyRouteComponent($$splitComponentImporter$J, "component")
});
const $$splitComponentImporter$I = () => import("./customer.addresses-Ds9Ipfqt.mjs");
const Route$I = createFileRoute("/_authenticated/customer/addresses")({
  component: lazyRouteComponent($$splitComponentImporter$I, "component")
});
const $$splitComponentImporter$H = () => import("./boutique.settings-sQMa2Gp8.mjs");
const Route$H = createFileRoute("/_authenticated/boutique/settings")({
  component: lazyRouteComponent($$splitComponentImporter$H, "component")
});
const $$splitComponentImporter$G = () => import("./boutique.reviews-Ch9VjuPV.mjs");
const Route$G = createFileRoute("/_authenticated/boutique/reviews")({
  component: lazyRouteComponent($$splitComponentImporter$G, "component")
});
const $$splitComponentImporter$F = () => import("./boutique.promotions-D6xFfFV0.mjs");
const Route$F = createFileRoute("/_authenticated/boutique/promotions")({
  component: lazyRouteComponent($$splitComponentImporter$F, "component")
});
const $$splitComponentImporter$E = () => import("./boutique.profile-V_XZ2mMT.mjs");
const Route$E = createFileRoute("/_authenticated/boutique/profile")({
  component: lazyRouteComponent($$splitComponentImporter$E, "component")
});
const $$splitComponentImporter$D = () => import("./boutique.products-FhKbs8-E.mjs");
const Route$D = createFileRoute("/_authenticated/boutique/products")({
  component: lazyRouteComponent($$splitComponentImporter$D, "component")
});
const $$splitComponentImporter$C = () => import("./boutique.orders-C2eKbZy9.mjs");
const Route$C = createFileRoute("/_authenticated/boutique/orders")({
  component: lazyRouteComponent($$splitComponentImporter$C, "component")
});
const $$splitComponentImporter$B = () => import("./boutique.notifications-BuKaKYxB.mjs");
const Route$B = createFileRoute("/_authenticated/boutique/notifications")({
  component: lazyRouteComponent($$splitComponentImporter$B, "component")
});
const $$splitComponentImporter$A = () => import("./boutique.inventory-Bclsw3Aa.mjs");
const Route$A = createFileRoute("/_authenticated/boutique/inventory")({
  component: lazyRouteComponent($$splitComponentImporter$A, "component")
});
const $$splitComponentImporter$z = () => import("./boutique.earnings-BLoWJIhP.mjs");
const Route$z = createFileRoute("/_authenticated/boutique/earnings")({
  component: lazyRouteComponent($$splitComponentImporter$z, "component")
});
const $$splitComponentImporter$y = () => import("./boutique.customers-C7ZpxDnV.mjs");
const Route$y = createFileRoute("/_authenticated/boutique/customers")({
  component: lazyRouteComponent($$splitComponentImporter$y, "component")
});
const $$splitComponentImporter$x = () => import("./boutique.analytics-2Kl3LHwJ.mjs");
const Route$x = createFileRoute("/_authenticated/boutique/analytics")({
  component: lazyRouteComponent($$splitComponentImporter$x, "component")
});
const $$splitComponentImporter$w = () => import("./artist.settings-CqfwuigC.mjs");
const Route$w = createFileRoute("/_authenticated/artist/settings")({
  component: lazyRouteComponent($$splitComponentImporter$w, "component")
});
const $$splitComponentImporter$v = () => import("./artist.services-Bcs9s-oK.mjs");
const Route$v = createFileRoute("/_authenticated/artist/services")({
  component: lazyRouteComponent($$splitComponentImporter$v, "component")
});
const $$splitComponentImporter$u = () => import("./artist.reviews-dw7SHBIw.mjs");
const Route$u = createFileRoute("/_authenticated/artist/reviews")({
  component: lazyRouteComponent($$splitComponentImporter$u, "component")
});
const $$splitComponentImporter$t = () => import("./artist.profile-aepEWnZc.mjs");
const Route$t = createFileRoute("/_authenticated/artist/profile")({
  component: lazyRouteComponent($$splitComponentImporter$t, "component")
});
const $$splitComponentImporter$s = () => import("./artist.portfolio-CUTp7qWw.mjs");
const Route$s = createFileRoute("/_authenticated/artist/portfolio")({
  component: lazyRouteComponent($$splitComponentImporter$s, "component")
});
const $$splitComponentImporter$r = () => import("./artist.notifications-DnDogNJJ.mjs");
const Route$r = createFileRoute("/_authenticated/artist/notifications")({
  component: lazyRouteComponent($$splitComponentImporter$r, "component")
});
const $$splitComponentImporter$q = () => import("./artist.earnings-swuQyoMN.mjs");
const Route$q = createFileRoute("/_authenticated/artist/earnings")({
  component: lazyRouteComponent($$splitComponentImporter$q, "component")
});
const $$splitComponentImporter$p = () => import("./artist.customers-C3T_NMCO.mjs");
const Route$p = createFileRoute("/_authenticated/artist/customers")({
  component: lazyRouteComponent($$splitComponentImporter$p, "component")
});
const $$splitComponentImporter$o = () => import("./artist.calendar-BaiwsQuC.mjs");
const Route$o = createFileRoute("/_authenticated/artist/calendar")({
  component: lazyRouteComponent($$splitComponentImporter$o, "component")
});
const $$splitComponentImporter$n = () => import("./artist.bookings-DuZYYVYh.mjs");
const Route$n = createFileRoute("/_authenticated/artist/bookings")({
  component: lazyRouteComponent($$splitComponentImporter$n, "component")
});
const $$splitComponentImporter$m = () => import("./artist.analytics-COYaFdJQ.mjs");
const Route$m = createFileRoute("/_authenticated/artist/analytics")({
  component: lazyRouteComponent($$splitComponentImporter$m, "component")
});
const $$splitComponentImporter$l = () => import("./apply._role-BZHwuZbf.mjs");
const Route$l = createFileRoute("/_authenticated/apply/$role")({
  component: lazyRouteComponent($$splitComponentImporter$l, "component")
});
const $$splitComponentImporter$k = () => import("./admin.users--pnImTjV.mjs");
const Route$k = createFileRoute("/_authenticated/admin/users")({
  component: lazyRouteComponent($$splitComponentImporter$k, "component")
});
const $$splitComponentImporter$j = () => import("./admin.support-BsEIPt1Y.mjs");
const Route$j = createFileRoute("/_authenticated/admin/support")({
  component: lazyRouteComponent($$splitComponentImporter$j, "component")
});
const $$splitComponentImporter$i = () => import("./admin.settings-BJy81fnJ.mjs");
const Route$i = createFileRoute("/_authenticated/admin/settings")({
  component: lazyRouteComponent($$splitComponentImporter$i, "component")
});
const $$splitComponentImporter$h = () => import("./admin.reports-CNx_SM7W.mjs");
const Route$h = createFileRoute("/_authenticated/admin/reports")({
  component: lazyRouteComponent($$splitComponentImporter$h, "component")
});
const $$splitComponentImporter$g = () => import("./admin.products-CqBZmbH5.mjs");
const Route$g = createFileRoute("/_authenticated/admin/products")({
  component: lazyRouteComponent($$splitComponentImporter$g, "component")
});
const $$splitComponentImporter$f = () => import("./admin.payments-C1RQari0.mjs");
const Route$f = createFileRoute("/_authenticated/admin/payments")({
  component: lazyRouteComponent($$splitComponentImporter$f, "component")
});
const $$splitComponentImporter$e = () => import("./admin.orders-B8SWR8N4.mjs");
const Route$e = createFileRoute("/_authenticated/admin/orders")({
  component: lazyRouteComponent($$splitComponentImporter$e, "component")
});
const $$splitComponentImporter$d = () => import("./admin.offers-D2Wn82QS.mjs");
const Route$d = createFileRoute("/_authenticated/admin/offers")({
  component: lazyRouteComponent($$splitComponentImporter$d, "component")
});
const $$splitComponentImporter$c = () => import("./admin.notifications-CSL3WOW5.mjs");
const Route$c = createFileRoute("/_authenticated/admin/notifications")({
  component: lazyRouteComponent($$splitComponentImporter$c, "component")
});
const $$splitComponentImporter$b = () => import("./admin.customers-ChVNV-_0.mjs");
const Route$b = createFileRoute("/_authenticated/admin/customers")({
  component: lazyRouteComponent($$splitComponentImporter$b, "component")
});
const $$splitComponentImporter$a = () => import("./admin.commissions-C6L19Pc4.mjs");
const Route$a = createFileRoute("/_authenticated/admin/commissions")({
  component: lazyRouteComponent($$splitComponentImporter$a, "component")
});
const $$splitComponentImporter$9 = () => import("./admin.categories-B_Lyqpo_.mjs");
const Route$9 = createFileRoute("/_authenticated/admin/categories")({
  component: lazyRouteComponent($$splitComponentImporter$9, "component")
});
const $$splitComponentImporter$8 = () => import("./admin.bookings-DhlU8p4y.mjs");
const Route$8 = createFileRoute("/_authenticated/admin/bookings")({
  component: lazyRouteComponent($$splitComponentImporter$8, "component")
});
const $$splitComponentImporter$7 = () => import("./admin.banners-Drc2ifMe.mjs");
const Route$7 = createFileRoute("/_authenticated/admin/banners")({
  component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
const $$splitComponentImporter$6 = () => import("./admin.applications-DaXj_fOv.mjs");
const Route$6 = createFileRoute("/_authenticated/admin/applications")({
  component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
const $$splitComponentImporter$5 = () => import("./account.orders-EC5YoFQp.mjs");
const Route$5 = createFileRoute("/_authenticated/account/orders")({
  head: () => ({
    meta: [{
      title: "My Orders — MEYU Signature"
    }, {
      name: "description",
      content: "Your orders."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
const $$splitComponentImporter$4 = () => import("./account.bookings-CNaFJ8XI.mjs");
const Route$4 = createFileRoute("/_authenticated/account/bookings")({
  head: () => ({
    meta: [{
      title: "My Bookings - MEYU Signature"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
const $$splitComponentImporter$3 = () => import("./account.addresses-S9k50yKQ.mjs");
const Route$3 = createFileRoute("/_authenticated/account/addresses")({
  head: () => ({
    meta: [{
      title: "My Addresses — MEYU Signature"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
const $$splitComponentImporter$2 = () => import("./group-admin.applications._id-aAnVAl8_.mjs");
const Route$2 = createFileRoute("/_authenticated/group-admin/applications/$id")({
  beforeLoad: async () => {
    const {
      data: u
    } = await supabase.auth.getUser();
    if (!u.user) throw redirect({
      to: "/auth"
    });
    const {
      data: roles
    } = await supabase.from("user_roles").select("role").eq("user_id", u.user.id);
    if (!roles?.some((r) => r.role === "admin")) throw redirect({
      to: "/account"
    });
  },
  component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
const $$splitComponentImporter$1 = () => import("./admin.vendors._role-BTaav1fu.mjs");
const Route$1 = createFileRoute("/_authenticated/admin/vendors/$role")({
  component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
const $$splitComponentImporter = () => import("./admin.applications._id-C-FdCxhV.mjs");
const Route = createFileRoute("/_authenticated/admin/applications/$id")({
  component: lazyRouteComponent($$splitComponentImporter, "component")
});
const WishlistRoute = Route$1L.update({
  id: "/wishlist",
  path: "/wishlist",
  getParentRoute: () => Route$1M
});
const TermsRoute = Route$1K.update({
  id: "/terms",
  path: "/terms",
  getParentRoute: () => Route$1M
});
const StoresRoute = Route$1J.update({
  id: "/stores",
  path: "/stores",
  getParentRoute: () => Route$1M
});
const SignatureRoute = Route$1I.update({
  id: "/signature",
  path: "/signature",
  getParentRoute: () => Route$1M
});
const ShoppingRoute = Route$1H.update({
  id: "/shopping",
  path: "/shopping",
  getParentRoute: () => Route$1M
});
const ShopRoute = Route$1G.update({
  id: "/shop",
  path: "/shop",
  getParentRoute: () => Route$1M
});
const SearchRoute = Route$1F.update({
  id: "/search",
  path: "/search",
  getParentRoute: () => Route$1M
});
const ResetPasswordRoute = Route$1E.update({
  id: "/reset-password",
  path: "/reset-password",
  getParentRoute: () => Route$1M
});
const RefundRoute = Route$1D.update({
  id: "/refund",
  path: "/refund",
  getParentRoute: () => Route$1M
});
const PrivacyRoute = Route$1C.update({
  id: "/privacy",
  path: "/privacy",
  getParentRoute: () => Route$1M
});
const OffersRoute = Route$1B.update({
  id: "/offers",
  path: "/offers",
  getParentRoute: () => Route$1M
});
const JournalRoute = Route$1A.update({
  id: "/journal",
  path: "/journal",
  getParentRoute: () => Route$1M
});
const HelpRoute = Route$1z.update({
  id: "/help",
  path: "/help",
  getParentRoute: () => Route$1M
});
const GroupRoute = Route$1y.update({
  id: "/group",
  path: "/group",
  getParentRoute: () => Route$1M
});
const ContactRoute = Route$1x.update({
  id: "/contact",
  path: "/contact",
  getParentRoute: () => Route$1M
});
const CheckoutRoute = Route$1w.update({
  id: "/checkout",
  path: "/checkout",
  getParentRoute: () => Route$1M
});
const CartRoute = Route$1v.update({
  id: "/cart",
  path: "/cart",
  getParentRoute: () => Route$1M
});
const BoutiquesRoute = Route$1u.update({
  id: "/boutiques",
  path: "/boutiques",
  getParentRoute: () => Route$1M
});
const AuthRoute = Route$1t.update({
  id: "/auth",
  path: "/auth",
  getParentRoute: () => Route$1M
});
const ArtistsRoute = Route$1s.update({
  id: "/artists",
  path: "/artists",
  getParentRoute: () => Route$1M
});
const AboutRoute = Route$1r.update({
  id: "/about",
  path: "/about",
  getParentRoute: () => Route$1M
});
const AuthenticatedRouteRoute = Route$1q.update({
  id: "/_authenticated",
  getParentRoute: () => Route$1M
});
const IndexRoute = Route$1p.update({
  id: "/",
  path: "/",
  getParentRoute: () => Route$1M
});
const StoresIdRoute = Route$1o.update({
  id: "/$id",
  path: "/$id",
  getParentRoute: () => StoresRoute
});
const ProductsIdRoute = Route$1n.update({
  id: "/products/$id",
  path: "/products/$id",
  getParentRoute: () => Route$1M
});
const BoutiquesIdRoute = Route$1m.update({
  id: "/$id",
  path: "/$id",
  getParentRoute: () => BoutiquesRoute
});
const ArtistsIdRoute = Route$1l.update({
  id: "/$id",
  path: "/$id",
  getParentRoute: () => ArtistsRoute
});
const AuthenticatedSellerRoute = Route$1k.update({
  id: "/seller",
  path: "/seller",
  getParentRoute: () => AuthenticatedRouteRoute
});
const AuthenticatedPendingRoute = Route$1j.update({
  id: "/pending",
  path: "/pending",
  getParentRoute: () => AuthenticatedRouteRoute
});
const AuthenticatedGroupAdminRoute = Route$1i.update({
  id: "/group-admin",
  path: "/group-admin",
  getParentRoute: () => AuthenticatedRouteRoute
});
const AuthenticatedDashboardRoute = Route$1h.update({
  id: "/dashboard",
  path: "/dashboard",
  getParentRoute: () => AuthenticatedRouteRoute
});
const AuthenticatedCustomerRoute = Route$1g.update({
  id: "/customer",
  path: "/customer",
  getParentRoute: () => AuthenticatedRouteRoute
});
const AuthenticatedBoutiqueRoute = Route$1f.update({
  id: "/boutique",
  path: "/boutique",
  getParentRoute: () => AuthenticatedRouteRoute
});
const AuthenticatedArtistRoute = Route$1e.update({
  id: "/artist",
  path: "/artist",
  getParentRoute: () => AuthenticatedRouteRoute
});
const AuthenticatedAdminRoute = Route$1d.update({
  id: "/admin",
  path: "/admin",
  getParentRoute: () => AuthenticatedRouteRoute
});
const AuthenticatedAccountRoute = Route$1c.update({
  id: "/account",
  path: "/account",
  getParentRoute: () => AuthenticatedRouteRoute
});
const AuthenticatedSellerIndexRoute = Route$1b.update({
  id: "/",
  path: "/",
  getParentRoute: () => AuthenticatedSellerRoute
});
const AuthenticatedCustomerIndexRoute = Route$1a.update({
  id: "/",
  path: "/",
  getParentRoute: () => AuthenticatedCustomerRoute
});
const AuthenticatedBoutiqueIndexRoute = Route$19.update({
  id: "/",
  path: "/",
  getParentRoute: () => AuthenticatedBoutiqueRoute
});
const AuthenticatedArtistIndexRoute = Route$18.update({
  id: "/",
  path: "/",
  getParentRoute: () => AuthenticatedArtistRoute
});
const AuthenticatedAdminIndexRoute = Route$17.update({
  id: "/",
  path: "/",
  getParentRoute: () => AuthenticatedAdminRoute
});
const AuthenticatedSellerShippingRoute = Route$16.update({
  id: "/shipping",
  path: "/shipping",
  getParentRoute: () => AuthenticatedSellerRoute
});
const AuthenticatedSellerSettingsRoute = Route$15.update({
  id: "/settings",
  path: "/settings",
  getParentRoute: () => AuthenticatedSellerRoute
});
const AuthenticatedSellerReviewsRoute = Route$14.update({
  id: "/reviews",
  path: "/reviews",
  getParentRoute: () => AuthenticatedSellerRoute
});
const AuthenticatedSellerReturnsRoute = Route$13.update({
  id: "/returns",
  path: "/returns",
  getParentRoute: () => AuthenticatedSellerRoute
});
const AuthenticatedSellerProfileRoute = Route$12.update({
  id: "/profile",
  path: "/profile",
  getParentRoute: () => AuthenticatedSellerRoute
});
const AuthenticatedSellerProductsRoute = Route$11.update({
  id: "/products",
  path: "/products",
  getParentRoute: () => AuthenticatedSellerRoute
});
const AuthenticatedSellerOrdersRoute = Route$10.update({
  id: "/orders",
  path: "/orders",
  getParentRoute: () => AuthenticatedSellerRoute
});
const AuthenticatedSellerNotificationsRoute = Route$$.update({
  id: "/notifications",
  path: "/notifications",
  getParentRoute: () => AuthenticatedSellerRoute
});
const AuthenticatedSellerInventoryRoute = Route$_.update({
  id: "/inventory",
  path: "/inventory",
  getParentRoute: () => AuthenticatedSellerRoute
});
const AuthenticatedSellerEarningsRoute = Route$Z.update({
  id: "/earnings",
  path: "/earnings",
  getParentRoute: () => AuthenticatedSellerRoute
});
const AuthenticatedSellerCustomersRoute = Route$Y.update({
  id: "/customers",
  path: "/customers",
  getParentRoute: () => AuthenticatedSellerRoute
});
const AuthenticatedSellerAnalyticsRoute = Route$X.update({
  id: "/analytics",
  path: "/analytics",
  getParentRoute: () => AuthenticatedSellerRoute
});
const AuthenticatedGroupAdminTransportRoute = Route$W.update({
  id: "/transport",
  path: "/transport",
  getParentRoute: () => AuthenticatedGroupAdminRoute
});
const AuthenticatedGroupAdminHolidaysRoute = Route$V.update({
  id: "/holidays",
  path: "/holidays",
  getParentRoute: () => AuthenticatedGroupAdminRoute
});
const AuthenticatedGroupAdminAuditRoute = Route$U.update({
  id: "/audit",
  path: "/audit",
  getParentRoute: () => AuthenticatedGroupAdminRoute
});
const AuthenticatedGroupAdminApplicationsRoute = Route$T.update({
  id: "/applications",
  path: "/applications",
  getParentRoute: () => AuthenticatedGroupAdminRoute
});
const AuthenticatedCustomerWishlistRoute = Route$S.update({
  id: "/wishlist",
  path: "/wishlist",
  getParentRoute: () => AuthenticatedCustomerRoute
});
const AuthenticatedCustomerWalletRoute = Route$R.update({
  id: "/wallet",
  path: "/wallet",
  getParentRoute: () => AuthenticatedCustomerRoute
});
const AuthenticatedCustomerTrackingRoute = Route$Q.update({
  id: "/tracking",
  path: "/tracking",
  getParentRoute: () => AuthenticatedCustomerRoute
});
const AuthenticatedCustomerSupportRoute = Route$P.update({
  id: "/support",
  path: "/support",
  getParentRoute: () => AuthenticatedCustomerRoute
});
const AuthenticatedCustomerSecurityRoute = Route$O.update({
  id: "/security",
  path: "/security",
  getParentRoute: () => AuthenticatedCustomerRoute
});
const AuthenticatedCustomerReviewsRoute = Route$N.update({
  id: "/reviews",
  path: "/reviews",
  getParentRoute: () => AuthenticatedCustomerRoute
});
const AuthenticatedCustomerProfileRoute = Route$M.update({
  id: "/profile",
  path: "/profile",
  getParentRoute: () => AuthenticatedCustomerRoute
});
const AuthenticatedCustomerOrdersRoute = Route$L.update({
  id: "/orders",
  path: "/orders",
  getParentRoute: () => AuthenticatedCustomerRoute
});
const AuthenticatedCustomerNotificationsRoute = Route$K.update({
  id: "/notifications",
  path: "/notifications",
  getParentRoute: () => AuthenticatedCustomerRoute
});
const AuthenticatedCustomerBookingsRoute = Route$J.update({
  id: "/bookings",
  path: "/bookings",
  getParentRoute: () => AuthenticatedCustomerRoute
});
const AuthenticatedCustomerAddressesRoute = Route$I.update({
  id: "/addresses",
  path: "/addresses",
  getParentRoute: () => AuthenticatedCustomerRoute
});
const AuthenticatedBoutiqueSettingsRoute = Route$H.update({
  id: "/settings",
  path: "/settings",
  getParentRoute: () => AuthenticatedBoutiqueRoute
});
const AuthenticatedBoutiqueReviewsRoute = Route$G.update({
  id: "/reviews",
  path: "/reviews",
  getParentRoute: () => AuthenticatedBoutiqueRoute
});
const AuthenticatedBoutiquePromotionsRoute = Route$F.update({
  id: "/promotions",
  path: "/promotions",
  getParentRoute: () => AuthenticatedBoutiqueRoute
});
const AuthenticatedBoutiqueProfileRoute = Route$E.update({
  id: "/profile",
  path: "/profile",
  getParentRoute: () => AuthenticatedBoutiqueRoute
});
const AuthenticatedBoutiqueProductsRoute = Route$D.update({
  id: "/products",
  path: "/products",
  getParentRoute: () => AuthenticatedBoutiqueRoute
});
const AuthenticatedBoutiqueOrdersRoute = Route$C.update({
  id: "/orders",
  path: "/orders",
  getParentRoute: () => AuthenticatedBoutiqueRoute
});
const AuthenticatedBoutiqueNotificationsRoute = Route$B.update({
  id: "/notifications",
  path: "/notifications",
  getParentRoute: () => AuthenticatedBoutiqueRoute
});
const AuthenticatedBoutiqueInventoryRoute = Route$A.update({
  id: "/inventory",
  path: "/inventory",
  getParentRoute: () => AuthenticatedBoutiqueRoute
});
const AuthenticatedBoutiqueEarningsRoute = Route$z.update({
  id: "/earnings",
  path: "/earnings",
  getParentRoute: () => AuthenticatedBoutiqueRoute
});
const AuthenticatedBoutiqueCustomersRoute = Route$y.update({
  id: "/customers",
  path: "/customers",
  getParentRoute: () => AuthenticatedBoutiqueRoute
});
const AuthenticatedBoutiqueAnalyticsRoute = Route$x.update({
  id: "/analytics",
  path: "/analytics",
  getParentRoute: () => AuthenticatedBoutiqueRoute
});
const AuthenticatedArtistSettingsRoute = Route$w.update({
  id: "/settings",
  path: "/settings",
  getParentRoute: () => AuthenticatedArtistRoute
});
const AuthenticatedArtistServicesRoute = Route$v.update({
  id: "/services",
  path: "/services",
  getParentRoute: () => AuthenticatedArtistRoute
});
const AuthenticatedArtistReviewsRoute = Route$u.update({
  id: "/reviews",
  path: "/reviews",
  getParentRoute: () => AuthenticatedArtistRoute
});
const AuthenticatedArtistProfileRoute = Route$t.update({
  id: "/profile",
  path: "/profile",
  getParentRoute: () => AuthenticatedArtistRoute
});
const AuthenticatedArtistPortfolioRoute = Route$s.update({
  id: "/portfolio",
  path: "/portfolio",
  getParentRoute: () => AuthenticatedArtistRoute
});
const AuthenticatedArtistNotificationsRoute = Route$r.update({
  id: "/notifications",
  path: "/notifications",
  getParentRoute: () => AuthenticatedArtistRoute
});
const AuthenticatedArtistEarningsRoute = Route$q.update({
  id: "/earnings",
  path: "/earnings",
  getParentRoute: () => AuthenticatedArtistRoute
});
const AuthenticatedArtistCustomersRoute = Route$p.update({
  id: "/customers",
  path: "/customers",
  getParentRoute: () => AuthenticatedArtistRoute
});
const AuthenticatedArtistCalendarRoute = Route$o.update({
  id: "/calendar",
  path: "/calendar",
  getParentRoute: () => AuthenticatedArtistRoute
});
const AuthenticatedArtistBookingsRoute = Route$n.update({
  id: "/bookings",
  path: "/bookings",
  getParentRoute: () => AuthenticatedArtistRoute
});
const AuthenticatedArtistAnalyticsRoute = Route$m.update({
  id: "/analytics",
  path: "/analytics",
  getParentRoute: () => AuthenticatedArtistRoute
});
const AuthenticatedApplyRoleRoute = Route$l.update({
  id: "/apply/$role",
  path: "/apply/$role",
  getParentRoute: () => AuthenticatedRouteRoute
});
const AuthenticatedAdminUsersRoute = Route$k.update({
  id: "/users",
  path: "/users",
  getParentRoute: () => AuthenticatedAdminRoute
});
const AuthenticatedAdminSupportRoute = Route$j.update({
  id: "/support",
  path: "/support",
  getParentRoute: () => AuthenticatedAdminRoute
});
const AuthenticatedAdminSettingsRoute = Route$i.update({
  id: "/settings",
  path: "/settings",
  getParentRoute: () => AuthenticatedAdminRoute
});
const AuthenticatedAdminReportsRoute = Route$h.update({
  id: "/reports",
  path: "/reports",
  getParentRoute: () => AuthenticatedAdminRoute
});
const AuthenticatedAdminProductsRoute = Route$g.update({
  id: "/products",
  path: "/products",
  getParentRoute: () => AuthenticatedAdminRoute
});
const AuthenticatedAdminPaymentsRoute = Route$f.update({
  id: "/payments",
  path: "/payments",
  getParentRoute: () => AuthenticatedAdminRoute
});
const AuthenticatedAdminOrdersRoute = Route$e.update({
  id: "/orders",
  path: "/orders",
  getParentRoute: () => AuthenticatedAdminRoute
});
const AuthenticatedAdminOffersRoute = Route$d.update({
  id: "/offers",
  path: "/offers",
  getParentRoute: () => AuthenticatedAdminRoute
});
const AuthenticatedAdminNotificationsRoute = Route$c.update({
  id: "/notifications",
  path: "/notifications",
  getParentRoute: () => AuthenticatedAdminRoute
});
const AuthenticatedAdminCustomersRoute = Route$b.update({
  id: "/customers",
  path: "/customers",
  getParentRoute: () => AuthenticatedAdminRoute
});
const AuthenticatedAdminCommissionsRoute = Route$a.update({
  id: "/commissions",
  path: "/commissions",
  getParentRoute: () => AuthenticatedAdminRoute
});
const AuthenticatedAdminCategoriesRoute = Route$9.update({
  id: "/categories",
  path: "/categories",
  getParentRoute: () => AuthenticatedAdminRoute
});
const AuthenticatedAdminBookingsRoute = Route$8.update({
  id: "/bookings",
  path: "/bookings",
  getParentRoute: () => AuthenticatedAdminRoute
});
const AuthenticatedAdminBannersRoute = Route$7.update({
  id: "/banners",
  path: "/banners",
  getParentRoute: () => AuthenticatedAdminRoute
});
const AuthenticatedAdminApplicationsRoute = Route$6.update({
  id: "/applications",
  path: "/applications",
  getParentRoute: () => AuthenticatedAdminRoute
});
const AuthenticatedAccountOrdersRoute = Route$5.update({
  id: "/orders",
  path: "/orders",
  getParentRoute: () => AuthenticatedAccountRoute
});
const AuthenticatedAccountBookingsRoute = Route$4.update({
  id: "/bookings",
  path: "/bookings",
  getParentRoute: () => AuthenticatedAccountRoute
});
const AuthenticatedAccountAddressesRoute = Route$3.update({
  id: "/addresses",
  path: "/addresses",
  getParentRoute: () => AuthenticatedAccountRoute
});
const AuthenticatedGroupAdminApplicationsIdRoute = Route$2.update({
  id: "/$id",
  path: "/$id",
  getParentRoute: () => AuthenticatedGroupAdminApplicationsRoute
});
const AuthenticatedAdminVendorsRoleRoute = Route$1.update({
  id: "/vendors/$role",
  path: "/vendors/$role",
  getParentRoute: () => AuthenticatedAdminRoute
});
const AuthenticatedAdminApplicationsIdRoute = Route.update({
  id: "/$id",
  path: "/$id",
  getParentRoute: () => AuthenticatedAdminApplicationsRoute
});
const AuthenticatedAccountRouteChildren = {
  AuthenticatedAccountAddressesRoute,
  AuthenticatedAccountBookingsRoute,
  AuthenticatedAccountOrdersRoute
};
const AuthenticatedAccountRouteWithChildren = AuthenticatedAccountRoute._addFileChildren(AuthenticatedAccountRouteChildren);
const AuthenticatedAdminApplicationsRouteChildren = {
  AuthenticatedAdminApplicationsIdRoute
};
const AuthenticatedAdminApplicationsRouteWithChildren = AuthenticatedAdminApplicationsRoute._addFileChildren(
  AuthenticatedAdminApplicationsRouteChildren
);
const AuthenticatedAdminRouteChildren = {
  AuthenticatedAdminApplicationsRoute: AuthenticatedAdminApplicationsRouteWithChildren,
  AuthenticatedAdminBannersRoute,
  AuthenticatedAdminBookingsRoute,
  AuthenticatedAdminCategoriesRoute,
  AuthenticatedAdminCommissionsRoute,
  AuthenticatedAdminCustomersRoute,
  AuthenticatedAdminNotificationsRoute,
  AuthenticatedAdminOffersRoute,
  AuthenticatedAdminOrdersRoute,
  AuthenticatedAdminPaymentsRoute,
  AuthenticatedAdminProductsRoute,
  AuthenticatedAdminReportsRoute,
  AuthenticatedAdminSettingsRoute,
  AuthenticatedAdminSupportRoute,
  AuthenticatedAdminUsersRoute,
  AuthenticatedAdminIndexRoute,
  AuthenticatedAdminVendorsRoleRoute
};
const AuthenticatedAdminRouteWithChildren = AuthenticatedAdminRoute._addFileChildren(AuthenticatedAdminRouteChildren);
const AuthenticatedArtistRouteChildren = {
  AuthenticatedArtistAnalyticsRoute,
  AuthenticatedArtistBookingsRoute,
  AuthenticatedArtistCalendarRoute,
  AuthenticatedArtistCustomersRoute,
  AuthenticatedArtistEarningsRoute,
  AuthenticatedArtistNotificationsRoute,
  AuthenticatedArtistPortfolioRoute,
  AuthenticatedArtistProfileRoute,
  AuthenticatedArtistReviewsRoute,
  AuthenticatedArtistServicesRoute,
  AuthenticatedArtistSettingsRoute,
  AuthenticatedArtistIndexRoute
};
const AuthenticatedArtistRouteWithChildren = AuthenticatedArtistRoute._addFileChildren(AuthenticatedArtistRouteChildren);
const AuthenticatedBoutiqueRouteChildren = {
  AuthenticatedBoutiqueAnalyticsRoute,
  AuthenticatedBoutiqueCustomersRoute,
  AuthenticatedBoutiqueEarningsRoute,
  AuthenticatedBoutiqueInventoryRoute,
  AuthenticatedBoutiqueNotificationsRoute,
  AuthenticatedBoutiqueOrdersRoute,
  AuthenticatedBoutiqueProductsRoute,
  AuthenticatedBoutiqueProfileRoute,
  AuthenticatedBoutiquePromotionsRoute,
  AuthenticatedBoutiqueReviewsRoute,
  AuthenticatedBoutiqueSettingsRoute,
  AuthenticatedBoutiqueIndexRoute
};
const AuthenticatedBoutiqueRouteWithChildren = AuthenticatedBoutiqueRoute._addFileChildren(
  AuthenticatedBoutiqueRouteChildren
);
const AuthenticatedCustomerRouteChildren = {
  AuthenticatedCustomerAddressesRoute,
  AuthenticatedCustomerBookingsRoute,
  AuthenticatedCustomerNotificationsRoute,
  AuthenticatedCustomerOrdersRoute,
  AuthenticatedCustomerProfileRoute,
  AuthenticatedCustomerReviewsRoute,
  AuthenticatedCustomerSecurityRoute,
  AuthenticatedCustomerSupportRoute,
  AuthenticatedCustomerTrackingRoute,
  AuthenticatedCustomerWalletRoute,
  AuthenticatedCustomerWishlistRoute,
  AuthenticatedCustomerIndexRoute
};
const AuthenticatedCustomerRouteWithChildren = AuthenticatedCustomerRoute._addFileChildren(
  AuthenticatedCustomerRouteChildren
);
const AuthenticatedGroupAdminApplicationsRouteChildren = {
  AuthenticatedGroupAdminApplicationsIdRoute
};
const AuthenticatedGroupAdminApplicationsRouteWithChildren = AuthenticatedGroupAdminApplicationsRoute._addFileChildren(
  AuthenticatedGroupAdminApplicationsRouteChildren
);
const AuthenticatedGroupAdminRouteChildren = {
  AuthenticatedGroupAdminApplicationsRoute: AuthenticatedGroupAdminApplicationsRouteWithChildren,
  AuthenticatedGroupAdminAuditRoute,
  AuthenticatedGroupAdminHolidaysRoute,
  AuthenticatedGroupAdminTransportRoute
};
const AuthenticatedGroupAdminRouteWithChildren = AuthenticatedGroupAdminRoute._addFileChildren(
  AuthenticatedGroupAdminRouteChildren
);
const AuthenticatedSellerRouteChildren = {
  AuthenticatedSellerAnalyticsRoute,
  AuthenticatedSellerCustomersRoute,
  AuthenticatedSellerEarningsRoute,
  AuthenticatedSellerInventoryRoute,
  AuthenticatedSellerNotificationsRoute,
  AuthenticatedSellerOrdersRoute,
  AuthenticatedSellerProductsRoute,
  AuthenticatedSellerProfileRoute,
  AuthenticatedSellerReturnsRoute,
  AuthenticatedSellerReviewsRoute,
  AuthenticatedSellerSettingsRoute,
  AuthenticatedSellerShippingRoute,
  AuthenticatedSellerIndexRoute
};
const AuthenticatedSellerRouteWithChildren = AuthenticatedSellerRoute._addFileChildren(AuthenticatedSellerRouteChildren);
const AuthenticatedRouteRouteChildren = {
  AuthenticatedAccountRoute: AuthenticatedAccountRouteWithChildren,
  AuthenticatedAdminRoute: AuthenticatedAdminRouteWithChildren,
  AuthenticatedArtistRoute: AuthenticatedArtistRouteWithChildren,
  AuthenticatedBoutiqueRoute: AuthenticatedBoutiqueRouteWithChildren,
  AuthenticatedCustomerRoute: AuthenticatedCustomerRouteWithChildren,
  AuthenticatedDashboardRoute,
  AuthenticatedGroupAdminRoute: AuthenticatedGroupAdminRouteWithChildren,
  AuthenticatedPendingRoute,
  AuthenticatedSellerRoute: AuthenticatedSellerRouteWithChildren,
  AuthenticatedApplyRoleRoute
};
const AuthenticatedRouteRouteWithChildren = AuthenticatedRouteRoute._addFileChildren(AuthenticatedRouteRouteChildren);
const ArtistsRouteChildren = {
  ArtistsIdRoute
};
const ArtistsRouteWithChildren = ArtistsRoute._addFileChildren(ArtistsRouteChildren);
const BoutiquesRouteChildren = {
  BoutiquesIdRoute
};
const BoutiquesRouteWithChildren = BoutiquesRoute._addFileChildren(
  BoutiquesRouteChildren
);
const StoresRouteChildren = {
  StoresIdRoute
};
const StoresRouteWithChildren = StoresRoute._addFileChildren(StoresRouteChildren);
const rootRouteChildren = {
  IndexRoute,
  AuthenticatedRouteRoute: AuthenticatedRouteRouteWithChildren,
  AboutRoute,
  ArtistsRoute: ArtistsRouteWithChildren,
  AuthRoute,
  BoutiquesRoute: BoutiquesRouteWithChildren,
  CartRoute,
  CheckoutRoute,
  ContactRoute,
  GroupRoute,
  HelpRoute,
  JournalRoute,
  OffersRoute,
  PrivacyRoute,
  RefundRoute,
  ResetPasswordRoute,
  SearchRoute,
  ShopRoute,
  ShoppingRoute,
  SignatureRoute,
  StoresRoute: StoresRouteWithChildren,
  TermsRoute,
  WishlistRoute,
  ProductsIdRoute
};
const routeTree = Route$1M._addFileChildren(rootRouteChildren)._addFileTypes();
const getRouter = () => {
  const queryClient = new QueryClient();
  const router2 = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0
  });
  return router2;
};
const router = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  getRouter
}, Symbol.toStringTag, { value: "Module" }));
export {
  Route$1F as R,
  StatusBadge as S,
  useWishlist as a,
  useCart as b,
  fetchVendors as c,
  bridal as d,
  fetchProducts as e,
  formatPrice as f,
  fetchArtists as g,
  a1 as h,
  Route$1o as i,
  Route$1n as j,
  kurti as k,
  lehenga as l,
  Route$1m as m,
  Route$1l as n,
  Route$Q as o,
  Route$1 as p,
  router as r,
  saree as s,
  useAuth as u
};
