"use client";
import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ref, uploadBytesResumable, getDownloadURL } from "firebase/storage";
import toast from "react-hot-toast";
import { ChevronLeft, ChevronRight, ImagePlus, Star, Trash2 } from "lucide-react";
import { storage } from "../../lib/firebase";

const MAX_IMAGES = 20;
const MAX_SIDE = 1600;

// Shrinks big phone photos before upload (faster + cheaper); falls back to the original file.
async function compress(file) {
  if (!file.type.startsWith("image/") || file.type === "image/gif") return file;
  try {
    const bmp = await createImageBitmap(file, { imageOrientation: "from-image" });
    const scale = Math.min(1, MAX_SIDE / Math.max(bmp.width, bmp.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bmp.width * scale);
    canvas.height = Math.round(bmp.height * scale);
    canvas.getContext("2d").drawImage(bmp, 0, 0, canvas.width, canvas.height);
    bmp.close?.();
    const blob = await new Promise((res) => canvas.toBlob(res, "image/jpeg", 0.85));
    return blob && blob.size < file.size ? blob : file;
  } catch {
    return file;
  }
}

function uploadOne(file, onProgress) {
  return new Promise((resolve, reject) => {
    const ext = file.type === "image/png" ? "png" : file.type === "image/webp" ? "webp" : "jpg";
    const name = `cars/${Date.now()}_${Math.random().toString(36).slice(2, 8)}.${ext}`;
    const task = uploadBytesResumable(ref(storage, name), file, { contentType: file.type || "image/jpeg" });
    task.on(
      "state_changed",
      (s) => onProgress(s.bytesTransferred / s.totalBytes),
      reject,
      async () => resolve(await getDownloadURL(task.snapshot.ref))
    );
  });
}

export default function ImageManager({ images, setImages }) {
  const inputRef = useRef(null);
  const [pending, setPending] = useState([]); // uploads in flight: {id, preview, progress}
  const [dragIndex, setDragIndex] = useState(null);
  const [overIndex, setOverIndex] = useState(null);
  const [dropActive, setDropActive] = useState(false);

  const total = images.length + pending.length;

  const addFiles = async (fileList) => {
    const files = Array.from(fileList).filter((f) => f.type.startsWith("image/"));
    if (!files.length) return toast.error("Kies afbeeldingsbestanden (JPG, PNG, WEBP).");
    const room = MAX_IMAGES - total;
    if (room <= 0) return toast.error(`Maximaal ${MAX_IMAGES} foto's per auto.`);
    if (files.length > room) toast(`Alleen de eerste ${room} foto's worden toegevoegd.`, { icon: "ℹ️" });

    await Promise.all(
      files.slice(0, room).map(async (original) => {
        const id = Math.random().toString(36).slice(2);
        const preview = URL.createObjectURL(original);
        setPending((p) => [...p, { id, preview, progress: 0 }]);
        try {
          const file = await compress(original);
          const url = await uploadOne(file, (progress) =>
            setPending((p) => p.map((x) => (x.id === id ? { ...x, progress } : x)))
          );
          setImages((prev) => [...prev, url]);
        } catch (err) {
          console.error("Upload failed:", err);
          toast.error(`Uploaden mislukt: ${original.name}`);
        } finally {
          setPending((p) => p.filter((x) => x.id !== id));
          URL.revokeObjectURL(preview);
        }
      })
    );
  };

  const move = (from, to) => {
    if (to < 0 || to >= images.length || from === to) return;
    setImages((prev) => {
      const next = [...prev];
      const [item] = next.splice(from, 1);
      next.splice(to, 0, item);
      return next;
    });
  };

  const makeCover = (i) => {
    move(i, 0);
    toast.success("Hoofdfoto ingesteld");
  };

  const remove = (i) => setImages((prev) => prev.filter((_, idx) => idx !== i));

  return (
    <div>
      <div className="mb-2 flex items-end justify-between gap-2">
        <div>
          <h3 className="font-semibold">Foto's</h3>
          <p className="text-xs text-zinc-400">
            De eerste foto is de hoofdfoto op de website. Sleep om te ordenen of gebruik de knoppen.
          </p>
        </div>
        <span className="shrink-0 text-xs text-zinc-400">
          {total}/{MAX_IMAGES}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
        <AnimatePresence initial={false}>
          {images.map((src, i) => (
            <motion.div
              key={src}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={{ duration: 0.2 }}
              draggable
              onDragStart={() => setDragIndex(i)}
              onDragOver={(e) => {
                e.preventDefault();
                setOverIndex(i);
              }}
              onDrop={(e) => {
                e.preventDefault();
                if (dragIndex !== null) move(dragIndex, i);
                setDragIndex(null);
                setOverIndex(null);
              }}
              onDragEnd={() => {
                setDragIndex(null);
                setOverIndex(null);
              }}
              className={`group relative overflow-hidden rounded-xl border bg-zinc-900 ${
                i === 0 ? "border-yellow-400 ring-1 ring-yellow-400/60" : "border-zinc-700"
              } ${overIndex === i && dragIndex !== null && dragIndex !== i ? "ring-2 ring-sky-400" : ""} ${
                dragIndex === i ? "opacity-40" : ""
              }`}
            >
              <img src={src} alt={`Foto ${i + 1}`} draggable={false} className="aspect-[4/3] w-full object-cover" />

              {i === 0 ? (
                <span className="absolute left-1.5 top-1.5 flex items-center gap-1 rounded-full bg-yellow-400 px-2 py-0.5 text-[11px] font-bold text-black">
                  <Star size={11} fill="currentColor" /> Hoofdfoto
                </span>
              ) : (
                <span className="absolute left-1.5 top-1.5 rounded-full bg-black/70 px-2 py-0.5 text-[11px] text-white">
                  {i + 1}
                </span>
              )}

              <button
                type="button"
                onClick={() => remove(i)}
                aria-label={`Foto ${i + 1} verwijderen`}
                className="absolute right-1.5 top-1.5 flex h-9 w-9 items-center justify-center rounded-full bg-black/70 text-red-300 active:scale-90 sm:h-8 sm:w-8"
              >
                <Trash2 size={16} />
              </button>

              <div className="flex items-center justify-between gap-1 bg-black/60 p-1.5">
                <button
                  type="button"
                  onClick={() => move(i, i - 1)}
                  disabled={i === 0}
                  aria-label="Naar voren"
                  className="flex h-9 w-9 items-center justify-center rounded-lg text-white active:bg-white/10 disabled:opacity-25 sm:h-8 sm:w-8"
                >
                  <ChevronLeft size={18} />
                </button>
                {i !== 0 ? (
                  <button
                    type="button"
                    onClick={() => makeCover(i)}
                    className="flex h-9 flex-1 items-center justify-center gap-1 rounded-lg bg-yellow-400/15 text-xs font-semibold text-yellow-300 active:bg-yellow-400/30 sm:h-8"
                  >
                    <Star size={13} /> Hoofdfoto
                  </button>
                ) : (
                  <span className="flex-1 text-center text-xs text-yellow-300">Standaard</span>
                )}
                <button
                  type="button"
                  onClick={() => move(i, i + 1)}
                  disabled={i === images.length - 1}
                  aria-label="Naar achteren"
                  className="flex h-9 w-9 items-center justify-center rounded-lg text-white active:bg-white/10 disabled:opacity-25 sm:h-8 sm:w-8"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {pending.map((p) => (
          <div key={p.id} className="relative overflow-hidden rounded-xl border border-zinc-700 bg-zinc-900">
            <img src={p.preview} alt="" className="aspect-[4/3] w-full object-cover opacity-40" />
            <div className="absolute inset-x-3 top-1/2 -translate-y-1/2">
              <div className="h-2 overflow-hidden rounded-full bg-black/60">
                <div
                  className="h-full bg-yellow-400 transition-[width]"
                  style={{ width: `${Math.max(6, Math.round(p.progress * 100))}%` }}
                />
              </div>
              <p className="mt-1 text-center text-xs text-white">Uploaden…</p>
            </div>
          </div>
        ))}

        {total < MAX_IMAGES && (
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            onDragOver={(e) => {
              if (e.dataTransfer.types.includes("Files")) {
                e.preventDefault();
                setDropActive(true);
              }
            }}
            onDragLeave={() => setDropActive(false)}
            onDrop={(e) => {
              if (!e.dataTransfer.files?.length) return;
              e.preventDefault();
              setDropActive(false);
              addFiles(e.dataTransfer.files);
            }}
            className={`flex aspect-[4/3] min-h-[112px] flex-col items-center justify-center gap-1.5 rounded-xl border-2 border-dashed text-sm transition active:scale-[0.98] ${
              dropActive
                ? "border-yellow-400 bg-yellow-400/10 text-yellow-300"
                : "border-zinc-600 text-zinc-300 hover:border-yellow-500/60 hover:text-yellow-300"
            }`}
          >
            <ImagePlus size={26} />
            <span className="px-2 text-center font-medium">Foto's toevoegen</span>
            <span className="hidden text-[11px] text-zinc-500 sm:block">of sleep ze hierheen</span>
          </button>
        )}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        className="hidden"
        onChange={(e) => {
          addFiles(e.target.files);
          e.target.value = "";
        }}
      />
    </div>
  );
}
