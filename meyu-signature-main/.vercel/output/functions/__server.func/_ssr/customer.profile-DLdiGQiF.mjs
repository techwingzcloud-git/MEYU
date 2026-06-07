import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { u as useAuth } from "./router-D7_qdocX.mjs";
import { u as useQueryClient, a as useQuery, b as useMutation } from "../_libs/tanstack__react-query.mjs";
import { s as supabase } from "./client-CTpR3cC5.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { j as Check, au as ShieldAlert } from "../_libs/lucide-react.mjs";
import "../_libs/tanstack__query-core.mjs";
import "../_libs/tanstack__react-router.mjs";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
import "node:stream";
import "../_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "../_libs/isbot.mjs";
import "../_libs/zod.mjs";
import "../_libs/supabase__supabase-js.mjs";
import "../_libs/supabase__postgrest-js.mjs";
import "../_libs/supabase__realtime-js.mjs";
import "../_libs/supabase__phoenix.mjs";
import "../_libs/supabase__storage-js.mjs";
import "../_libs/iceberg-js.mjs";
import "../_libs/supabase__auth-js.mjs";
import "tslib";
import "../_libs/supabase__functions-js.mjs";
function ProfilePage() {
  const {
    user
  } = useAuth();
  const qc = useQueryClient();
  const {
    data: profile,
    isLoading
  } = useQuery({
    queryKey: ["profile", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const {
        data
      } = await supabase.from("profiles").select("*").eq("id", user.id).maybeSingle();
      return data;
    }
  });
  const [form, setForm] = reactExports.useState({
    full_name: "",
    email: "",
    phone: "",
    date_of_birth: "",
    gender: "",
    avatar_url: ""
  });
  reactExports.useEffect(() => {
    if (profile) {
      setForm({
        full_name: profile.full_name ?? "",
        email: profile.email ?? "",
        phone: profile.phone ?? "",
        date_of_birth: profile.date_of_birth ?? "",
        gender: profile.gender ?? "",
        avatar_url: profile.avatar_url ?? ""
      });
    }
  }, [profile]);
  const save = useMutation({
    mutationFn: async () => {
      const payload = {
        ...form,
        date_of_birth: form.date_of_birth || null
      };
      const {
        error
      } = await supabase.from("profiles").update(payload).eq("id", user.id);
      if (error) throw error;
    },
    onSuccess: () => {
      toast.success("Profile updated");
      qc.invalidateQueries({
        queryKey: ["profile"]
      });
    },
    onError: (e) => toast.error(e.message)
  });
  const uploadAvatar = async (file) => {
    const path = `${user.id}/avatar-${Date.now()}-${file.name}`;
    const {
      error
    } = await supabase.storage.from("kyc-documents").upload(path, file, {
      upsert: true
    });
    if (error) return toast.error(error.message);
    const {
      data
    } = supabase.storage.from("kyc-documents").getPublicUrl(path);
    setForm((f) => ({
      ...f,
      avatar_url: data.publicUrl
    }));
    toast.success("Photo selected — click save");
  };
  if (isLoading) return /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Loading…" });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl text-gold-gradient", children: "My Profile" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border border-border/60 p-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-20 w-20 rounded-full bg-muted overflow-hidden border border-gold/40", children: form.avatar_url ? /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: form.avatar_url, alt: "", className: "h-full w-full object-cover" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-full w-full grid place-items-center text-xl font-display text-gold", children: (form.full_name || form.email || "?")[0]?.toUpperCase() }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "text-xs tracking-luxe text-gold cursor-pointer hover:underline", children: [
        "Change photo",
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "file", accept: "image/*", className: "hidden", onChange: (e) => e.target.files?.[0] && uploadAvatar(e.target.files[0]) })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: (e) => {
      e.preventDefault();
      save.mutate();
    }, className: "grid sm:grid-cols-2 gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Full name", value: form.full_name, onChange: (v) => setForm({
        ...form,
        full_name: v
      }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Email", type: "email", value: form.email, onChange: (v) => setForm({
        ...form,
        email: v
      }), badge: profile?.email_verified ? /* @__PURE__ */ jsxRuntimeExports.jsx(Verified, {}) : /* @__PURE__ */ jsxRuntimeExports.jsx(NotVerified, {}) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Mobile", value: form.phone, onChange: (v) => setForm({
        ...form,
        phone: v
      }), badge: profile?.mobile_verified ? /* @__PURE__ */ jsxRuntimeExports.jsx(Verified, {}) : /* @__PURE__ */ jsxRuntimeExports.jsx(NotVerified, {}) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Date of birth", type: "date", value: form.date_of_birth, onChange: (v) => setForm({
        ...form,
        date_of_birth: v
      }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-[10px] tracking-luxe text-muted-foreground", children: "Gender" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { className: "mt-1 w-full bg-background border border-border/60 px-3 py-2.5 text-sm focus:border-gold outline-none", value: form.gender, onChange: (e) => setForm({
          ...form,
          gender: e.target.value
        }), children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "Prefer not to say" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "female", children: "Female" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "male", children: "Male" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "other", children: "Other" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "sm:col-span-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "submit", disabled: save.isPending, className: "bg-gold-gradient px-6 py-3 text-xs tracking-luxe text-ink disabled:opacity-50", children: save.isPending ? "Saving…" : "Save changes" }) })
    ] })
  ] });
}
function Field({
  label,
  value,
  onChange,
  type = "text",
  badge
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-[10px] tracking-luxe text-muted-foreground", children: label }),
      badge
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type, value, onChange: (e) => onChange(e.target.value), className: "mt-1 w-full bg-background border border-border/60 px-3 py-2.5 text-sm focus:border-gold outline-none" })
  ] });
}
const Verified = () => /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[9px] tracking-luxe text-emerald-400 flex items-center gap-1", children: [
  /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "h-3 w-3" }),
  " Verified"
] });
const NotVerified = () => /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[9px] tracking-luxe text-muted-foreground flex items-center gap-1", children: [
  /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldAlert, { className: "h-3 w-3" }),
  " Unverified"
] });
export {
  ProfilePage as component
};
