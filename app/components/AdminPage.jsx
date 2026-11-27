"use client";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import toast, { Toaster } from "react-hot-toast";
import { Eye, EyeOff, LogOut, Plus, RefreshCw, Search, X } from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import { useCars } from "../hooks/useCars";
import CarForm from "./CarForm";
import CarList from "./CarList";
import ConfirmDialog from "./admin/ConfirmDialog";

const initialForm = {
  title: "",
  brand: "",
  model: "",
  year: "",
  fuel: "",
  transmission: "",
  kilometer: "",
  price: "",
  color: "",
  doors: "",
  horsepower: "",
  vin: "",
  options: "",
  description: "",
  images: [],
};

// Existing documents may lack fields or hold numbers; normalise so inputs stay controlled.
const toForm = (car) => {
  const f = { ...initialForm };
  for (const k of Object.keys(initialForm)) {
    if (car[k] !== undefined && car[k] !== null) f[k] = k === "images" ? [...car.images] : String(car[k]);
  }
  return f;
};

const num = (v) => Number(String(v ?? "").replace(/[^\d]/g, "")) || 0;

const SORTS = {
  new: (a, b) => (b.createdAt || 0) - (a.createdAt || 0),
  priceAsc: (a, b) => num(a.price) - num(b.price),
  priceDesc: (a, b) => num(b.price) - num(a.price),
  year: (a, b) => num(b.year) - num(a.year),
  title: (a, b) => (a.title || "").localeCompare(b.title || ""),
};

function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      await onLogin(email, password);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  const field =
    "w-full rounded-lg border border-zinc-700 bg-zinc-950 px-4 py-3 text-base text-white outline-none focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400/30";

  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <motion.form
        onSubmit={submit}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-sm rounded-2xl border border-zinc-800 bg-zinc-900 p-6 shadow-2xl"
      >
        <img src="/logo.jpg" alt="" className="mx-auto mb-3 h-14 w-14 rounded-full object-cover" />
        <h1 className="mb-1 text-center text-2xl font-bold text-yellow-400">Beheer</h1>
        <p className="mb-5 text-center text-sm text-zinc-400">Log in om auto's te beheren</p>

        <label className="mb-1 block text-sm text-zinc-300">E-mail</label>
        <input
          type="email"
          required
          autoComplete="email"
          className={`${field} mb-3`}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <label className="mb-1 block text-sm text-zinc-300">Wachtwoord</label>
        <div className="relative mb-3">
          <input
            type={show ? "text" : "password"}
            required
            autoComplete="current-password"
            className={`${field} pr-12`}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button
            type="button"
            onClick={() => setShow((s) => !s)}
            aria-label={show ? "Verberg wachtwoord" : "Toon wachtwoord"}
            className="absolute right-1 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center text-zinc-400"
          >
            {show ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>

        {error && (
          <p role="alert" className="mb-3 rounded-lg bg-red-500/10 px-3 py-2 text-sm text-red-300">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={busy}
          className="w-full rounded-lg bg-yellow-400 py-3 font-bold text-black active:scale-95 disabled:opacity-60"
        >
          {busy ? "Inloggen..." : "Inloggen"}
        </button>
      </motion.form>
    </div>
  );
}

export default function AdminPage() {
  const { user, loading: authLoading, login, logout } = useAuth();
  const { cars, loading, error, loadCars, saveCar, deleteCar } = useCars();

  const [editor, setEditor] = useState(null); // null = closed, else { id: string|null }
  const [form, setForm] = useState(initialForm);
  const [baseline, setBaseline] = useState(JSON.stringify(initialForm));
  const [saving, setSaving] = useState(false);
  const [confirmDiscard, setConfirmDiscard] = useState(false);
  const [toDelete, setToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("new");

  useEffect(() => {
    if (user) loadCars();
  }, [user, loadCars]);

  const dirty = editor !== null && JSON.stringify(form) !== baseline;

  const openEditor = (id, data) => {
    setForm(data);
    setBaseline(JSON.stringify(data));
    setEditor({ id });
  };

  const requestClose = () => {
    if (saving) return;
    if (dirty) setConfirmDiscard(true);
    else setEditor(null);
  };

  // lock page scroll + Esc while the editor is open
  useEffect(() => {
    if (!editor) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && !confirmDiscard && !toDelete && requestClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [editor, dirty, saving, confirmDiscard, toDelete]);

  // warn before leaving the tab with unsaved edits
  useEffect(() => {
    if (!dirty) return;
    const warn = (e) => {
      e.preventDefault();
      e.returnValue = "";
    };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (saving) return;
    setSaving(true);
    try {
      await saveCar(form, editor.id);
      toast.success(editor.id ? "Wijzigingen opgeslagen" : "Auto toegevoegd");
      setEditor(null);
    } catch (err) {
      console.error("Fout bij opslaan:", err);
      toast.error(err.message?.startsWith("Vul") ? err.message : "Opslaan mislukt. Probeer het opnieuw.");
    } finally {
      setSaving(false);
    }
  };

  const handleDuplicate = (car) => {
    const copy = toForm(car);
    copy.title = `${copy.title} (kopie)`.trim();
    openEditor(null, copy);
    toast("Kopie geladen. Pas aan en sla op.", { icon: "📋" });
  };

  const confirmDelete = async () => {
    setDeleting(true);
    try {
      await deleteCar(toDelete.id);
      toast.success("Auto verwijderd");
      setToDelete(null);
    } catch (err) {
      console.error(err);
      toast.error("Verwijderen mislukt");
    } finally {
      setDeleting(false);
    }
  };

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return cars
      .filter((c) => !q || [c.title, c.brand, c.model, c.year, c.vin].join(" ").toLowerCase().includes(q))
      .sort(SORTS[sort]);
  }, [cars, query, sort]);

  if (authLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-zinc-700 border-t-yellow-400" />
      </div>
    );
  }

  if (!user) {
    return (
      <>
        <Toaster />
        <Login onLogin={login} />
      </>
    );
  }

  const withoutPhotos = cars.filter((c) => !c.images?.length).length;

  return (
    <div className="mx-auto max-w-5xl px-4 pb-24 pt-4 sm:px-6">
      <Toaster position="top-center" toastOptions={{ style: { background: "#18181b", color: "#fff" } }} />

      <header className="sticky top-0 z-30 -mx-4 mb-4 flex items-center gap-3 border-b border-zinc-800 bg-[#0f0f0f]/90 px-4 py-3 backdrop-blur sm:-mx-6 sm:px-6">
        <img src="/logo.jpg" alt="" className="h-9 w-9 rounded-full object-cover" />
        <div className="min-w-0 flex-1">
          <h1 className="truncate text-lg font-bold leading-tight">Auto Beheer</h1>
          <p className="truncate text-xs text-zinc-400">{user.email}</p>
        </div>
        <button
          onClick={() => openEditor(null, initialForm)}
          className="hidden items-center gap-1.5 rounded-lg bg-yellow-400 px-4 py-2.5 font-bold text-black active:scale-95 sm:flex"
        >
          <Plus size={18} /> Nieuwe auto
        </button>
        <button
          onClick={logout}
          aria-label="Uitloggen"
          className="flex h-11 w-11 items-center justify-center rounded-lg text-zinc-300 active:bg-white/10"
        >
          <LogOut size={20} />
        </button>
      </header>

      <div className="mb-4 grid grid-cols-3 gap-3 text-center">
        {[
          ["Auto's", cars.length],
          ["Zonder foto", withoutPhotos],
          ["Zichtbaar", visible.length],
        ].map(([label, value]) => (
          <div key={label} className="rounded-xl border border-zinc-800 bg-zinc-900/60 py-3">
            <div className={`text-2xl font-bold ${label === "Zonder foto" && value ? "text-orange-400" : "text-yellow-400"}`}>
              {value}
            </div>
            <div className="text-xs text-zinc-400">{label}</div>
          </div>
        ))}
      </div>

      <div className="mb-4 flex gap-2">
        <div className="relative flex-1">
          <Search size={18} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Zoek op titel, merk, model, VIN..."
            className="w-full rounded-lg border border-zinc-700 bg-zinc-950 py-3 pl-10 pr-10 text-base outline-none focus:border-yellow-400"
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              aria-label="Wis zoekopdracht"
              className="absolute right-1 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center text-zinc-400"
            >
              <X size={16} />
            </button>
          )}
        </div>
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          aria-label="Sorteren"
          className="rounded-lg border border-zinc-700 bg-zinc-950 px-3 text-base outline-none focus:border-yellow-400"
        >
          <option value="new">Nieuwste</option>
          <option value="priceAsc">Prijs ↑</option>
          <option value="priceDesc">Prijs ↓</option>
          <option value="year">Bouwjaar</option>
          <option value="title">A–Z</option>
        </select>
        <button
          onClick={loadCars}
          aria-label="Vernieuwen"
          className="flex w-11 items-center justify-center rounded-lg border border-zinc-700 text-zinc-300 active:bg-white/10"
        >
          <RefreshCw size={18} className={loading ? "animate-spin" : ""} />
        </button>
      </div>

      {error && (
        <p className="mb-4 rounded-lg bg-red-500/10 px-4 py-3 text-sm text-red-300">
          Auto's laden mislukt. Controleer je verbinding en probeer opnieuw.
        </p>
      )}

      {loading && !cars.length ? (
        <div className="grid gap-3 lg:grid-cols-2">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="h-36 animate-pulse rounded-2xl bg-zinc-900" />
          ))}
        </div>
      ) : (
        <CarList
          cars={visible}
          onEdit={(car) => openEditor(car.id, toForm(car))}
          onDuplicate={handleDuplicate}
          onDelete={setToDelete}
          emptyText={cars.length ? "Geen auto's voor deze zoekopdracht." : "Nog geen auto's. Voeg je eerste auto toe!"}
        />
      )}

      {/* mobile add button */}
      <button
        onClick={() => openEditor(null, initialForm)}
        aria-label="Nieuwe auto"
        className="fixed bottom-5 right-5 z-30 flex h-14 items-center gap-2 rounded-full bg-yellow-400 px-5 font-bold text-black shadow-xl shadow-black/50 active:scale-95 sm:hidden"
      >
        <Plus size={22} /> Nieuw
      </button>

      {/* editor drawer */}
      <AnimatePresence>
        {editor && (
          <motion.div
            key="editor"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm"
            onClick={requestClose}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={editor.id ? "Auto bewerken" : "Nieuwe auto"}
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", stiffness: 340, damping: 36 }}
              onClick={(e) => e.stopPropagation()}
              className="absolute inset-x-0 bottom-0 top-0 mx-auto flex max-w-3xl flex-col bg-[#111] shadow-2xl sm:top-6 sm:rounded-t-3xl sm:border sm:border-zinc-800"
            >
              <div className="flex items-center gap-2 border-b border-zinc-800 px-4 py-3 sm:px-6">
                <h2 className="min-w-0 flex-1 truncate text-lg font-bold">
                  {editor.id ? `Bewerk: ${form.title || "auto"}` : "Nieuwe auto"}
                </h2>
                <button
                  onClick={requestClose}
                  aria-label="Sluiten"
                  className="flex h-11 w-11 items-center justify-center rounded-lg text-zinc-300 active:bg-white/10"
                >
                  <X size={22} />
                </button>
              </div>
              <CarForm
                form={form}
                setForm={setForm}
                onSubmit={handleSubmit}
                onCancel={requestClose}
                editMode={!!editor.id}
                saving={saving}
                dirty={dirty}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <ConfirmDialog
        open={confirmDiscard}
        title="Wijzigingen weggooien?"
        message="Je hebt niet-opgeslagen wijzigingen. Deze gaan verloren."
        confirmLabel="Weggooien"
        cancelLabel="Verder bewerken"
        danger
        onCancel={() => setConfirmDiscard(false)}
        onConfirm={() => {
          setConfirmDiscard(false);
          setEditor(null);
        }}
      />
      <ConfirmDialog
        open={!!toDelete}
        title="Auto verwijderen?"
        message={`"${toDelete?.title || ""}" wordt definitief verwijderd van de website. Dit kan niet ongedaan worden gemaakt.`}
        confirmLabel="Verwijderen"
        danger
        busy={deleting}
        onCancel={() => setToDelete(null)}
        onConfirm={confirmDelete}
      />
    </div>
  );
}
