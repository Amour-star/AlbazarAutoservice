"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, animate, motion, useMotionValue } from "framer-motion";
import {
  HiOutlineChevronLeft,
  HiOutlineChevronRight,
  HiOutlineX,
  HiOutlineZoomIn,
  HiOutlineZoomOut,
} from "react-icons/hi";

const MAX_SCALE = 4;
const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

const slideVariants = {
  enter: (dir) => ({ x: dir > 0 ? "40%" : "-40%", opacity: 0, scale: 0.96 }),
  center: { x: 0, opacity: 1, scale: 1 },
  exit: (dir) => ({ x: dir > 0 ? "-40%" : "40%", opacity: 0, scale: 0.96 }),
};

/**
 * Fullscreen, touch-friendly image viewer.
 * - swipe left/right (or arrows / keyboard) to change image
 * - pinch, double-tap/double-click or mouse wheel to zoom, drag to pan
 * - thumbnail strip, counter, Esc to close
 */
export default function ImageViewer({ images, startIndex = 0, title = "", onClose }) {
  const [[index, direction], setPage] = useState([startIndex, 0]);
  const [zoom, setZoom] = useState({ scale: 1, x: 0, y: 0 });
  const [showHint, setShowHint] = useState(true);
  const [mounted, setMounted] = useState(false);

  const stageRef = useRef(null);
  const thumbsRef = useRef(null);
  const pointers = useRef(new Map());
  const dragX = useMotionValue(0);
  const dragY = useMotionValue(0);
  const swipe = useRef(null);
  const gesture = useRef({ pinchDist: 0, pinchScale: 1, panStart: null, lastTap: 0 });
  const total = images.length;
  const zoomed = zoom.scale > 1;

  const resetZoom = useCallback(() => setZoom({ scale: 1, x: 0, y: 0 }), []);

  const paginate = useCallback(
    (dir) => {
      if (total < 2) return;
      resetZoom();
      setPage(([i]) => [(i + dir + total) % total, dir]);
    },
    [total, resetZoom]
  );

  const goTo = (i) => {
    if (i === index) return;
    resetZoom();
    setPage([i, i > index ? 1 : -1]);
  };

  useEffect(() => setMounted(true), []);

  // lock page scroll while open
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  useEffect(() => {
    const t = setTimeout(() => setShowHint(false), 3200);
    return () => clearTimeout(t);
  }, []);

  // keyboard
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        zoomed ? resetZoom() : onClose();
      } else if (e.key === "ArrowRight") paginate(1);
      else if (e.key === "ArrowLeft") paginate(-1);
      else if (e.key === "+" || e.key === "=") zoomBy(1.5);
      else if (e.key === "-") zoomBy(1 / 1.5);
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paginate, onClose, zoomed]);

  // preload neighbours
  useEffect(() => {
    [index + 1, index - 1].forEach((i) => {
      const img = new Image();
      img.src = images[(i + total) % total];
    });
  }, [index, images, total]);

  // keep active thumbnail visible
  useEffect(() => {
    const el = thumbsRef.current?.children[index];
    el?.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
  }, [index]);

  const clampPan = (scale, x, y) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect || scale <= 1) return { scale, x: 0, y: 0 };
    const maxX = (rect.width * (scale - 1)) / 2;
    const maxY = (rect.height * (scale - 1)) / 2;
    return { scale, x: clamp(x, -maxX, maxX), y: clamp(y, -maxY, maxY) };
  };

  // zoom keeping the point (cx, cy) (relative to stage centre) fixed
  const zoomTo = (nextScale, cx = 0, cy = 0) => {
    setZoom((z) => {
      const scale = clamp(nextScale, 1, MAX_SCALE);
      const ratio = scale / z.scale;
      return clampPan(scale, cx - (cx - z.x) * ratio, cy - (cy - z.y) * ratio);
    });
  };
  const zoomBy = (factor) => setZoom((z) => clampPan(clamp(z.scale * factor, 1, MAX_SCALE), z.x, z.y));

  const centreOffset = (clientX, clientY) => {
    const r = stageRef.current.getBoundingClientRect();
    return [clientX - (r.left + r.width / 2), clientY - (r.top + r.height / 2)];
  };

  const toggleZoomAt = (clientX, clientY) => {
    if (zoomed) return resetZoom();
    const [cx, cy] = centreOffset(clientX, clientY);
    zoomTo(2.5, cx, cy);
  };

  // pointer handling: pinch + pan (only while zoomed) + double tap
  const onPointerDown = (e) => {
    if (e.target.closest("[data-ui]")) return;
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const g = gesture.current;
    swipe.current = pointers.current.size === 1 && !zoomed ? { x: e.clientX, y: e.clientY, t: Date.now(), axis: null } : null;
    if (pointers.current.size === 2) {
      swipe.current = null;
      const [a, b] = [...pointers.current.values()];
      g.pinchDist = Math.hypot(a.x - b.x, a.y - b.y);
      g.pinchScale = zoom.scale;
      g.panStart = null;
      // immediately mark as zoomed so swipe-drag is disabled during pinch
      if (zoom.scale === 1) setZoom((z) => ({ ...z, scale: 1.001 }));
    } else if (zoomed) {
      g.panStart = { x: e.clientX, y: e.clientY, zx: zoom.x, zy: zoom.y };
      stageRef.current.setPointerCapture?.(e.pointerId);
    }
    if (pointers.current.size === 1 && e.pointerType !== "mouse") {
      const now = Date.now();
      if (now - g.lastTap < 280) {
        toggleZoomAt(e.clientX, e.clientY);
        g.lastTap = 0;
      } else g.lastTap = now;
    }
  };

  const onPointerMove = (e) => {
    if (!pointers.current.has(e.pointerId)) return;
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const g = gesture.current;
    if (pointers.current.size === 2) {
      const [a, b] = [...pointers.current.values()];
      const dist = Math.hypot(a.x - b.x, a.y - b.y);
      const [cx, cy] = centreOffset((a.x + b.x) / 2, (a.y + b.y) / 2);
      zoomTo(g.pinchScale * (dist / g.pinchDist), cx, cy);
    } else if (g.panStart && zoomed) {
      const ps = g.panStart;
      const { clientX, clientY } = e;
      setZoom((z) => clampPan(z.scale, ps.zx + clientX - ps.x, ps.zy + clientY - ps.y));
    } else if (swipe.current) {
      const sw = swipe.current;
      const dx = e.clientX - sw.x;
      const dy = e.clientY - sw.y;
      if (!sw.axis && Math.hypot(dx, dy) > 8) sw.axis = Math.abs(dx) >= Math.abs(dy) ? "x" : "y";
      if (sw.axis === "x") dragX.set(dx);
      else if (sw.axis === "y") dragY.set(Math.max(0, dy));
    }
  };

  const finishSwipe = (e) => {
    const sw = swipe.current;
    swipe.current = null;
    if (!sw || !sw.axis) return;
    const dx = e.clientX - sw.x;
    const dy = e.clientY - sw.y;
    const dt = Math.max(Date.now() - sw.t, 1);
    if (sw.axis === "x" && (Math.abs(dx) > 70 || (Math.abs(dx) > 30 && Math.abs(dx) / dt > 0.5))) {
      dragX.set(0);
      paginate(dx < 0 ? 1 : -1);
    } else if (sw.axis === "y" && dy > 110) {
      onClose();
    } else {
      animate(dragX, 0, { type: "spring", stiffness: 400, damping: 35 });
      animate(dragY, 0, { type: "spring", stiffness: 400, damping: 35 });
    }
  };

  const onPointerUp = (e) => {
    if (e.type === "pointerup") finishSwipe(e);
    else swipe.current = null;
    pointers.current.delete(e.pointerId);
    gesture.current.panStart = null;
    if (pointers.current.size === 0) setZoom((z) => (z.scale < 1.05 ? { scale: 1, x: 0, y: 0 } : z));
  };

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const onWheel = (e) => {
      e.preventDefault();
      const [cx, cy] = centreOffset(e.clientX, e.clientY);
      zoomTo(zoom.scale * (e.deltaY < 0 ? 1.2 : 1 / 1.2), cx, cy);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [zoom.scale, mounted]);

  if (!mounted) return null;

  return createPortal(
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={title ? `Foto's van ${title}` : "Fotoviewer"}
      onClick={(e) => e.stopPropagation()} // portal events bubble through React tree to the car modal backdrop
      className="fixed inset-0 z-[100] flex flex-col bg-black/[0.97] text-white select-none"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      {/* top bar */}
      <div data-ui className="relative z-10 flex items-center justify-between gap-3 px-4 py-3 pt-[max(0.75rem,env(safe-area-inset-top))]">
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold">{title}</p>
          <p className="text-xs text-gray-400 tabular-nums">
            {index + 1} / {total}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => zoomBy(1 / 1.5)}
            disabled={!zoomed}
            aria-label="Uitzoomen"
            className="hidden sm:flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-xl transition hover:bg-white/20 disabled:opacity-30"
          >
            <HiOutlineZoomOut />
          </button>
          <button
            onClick={() => zoomBy(1.5)}
            disabled={zoom.scale >= MAX_SCALE}
            aria-label="Inzoomen"
            className="hidden sm:flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-xl transition hover:bg-white/20 disabled:opacity-30"
          >
            <HiOutlineZoomIn />
          </button>
          <button
            onClick={onClose}
            aria-label="Sluit fotoviewer"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-2xl transition hover:bg-white/25 active:scale-90"
          >
            <HiOutlineX />
          </button>
        </div>
      </div>

      {/* stage */}
      <div
        ref={stageRef}
        className="relative flex-1 min-h-0 overflow-hidden touch-none"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onDoubleClick={(e) => e.pointerType !== "touch" && !e.target.closest("[data-ui]") && toggleZoomAt(e.clientX, e.clientY)}
        onClick={(e) => {
          // click on the dark backdrop (not the image / controls) closes
          if (e.target === e.currentTarget && !zoomed) onClose();
        }}
      >
        <AnimatePresence initial={false} custom={direction} mode="popLayout">
          <motion.div
            key={index}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            className="absolute inset-0"
          >
            <motion.div style={{ x: dragX, y: dragY }} className="flex h-full w-full items-center justify-center">
            <img
              src={images[index]}
              alt={`${title} foto ${index + 1}`}
              draggable={false}
              className={`max-h-full max-w-full object-contain will-change-transform ${zoomed ? "cursor-grab" : "cursor-zoom-in"}`}
              style={{
                transform: `translate3d(${zoom.x}px, ${zoom.y}px, 0) scale(${zoom.scale})`,
                transition: pointers.current.size ? "none" : "transform 0.25s ease-out",
              }}
            />
            </motion.div>
          </motion.div>
        </AnimatePresence>

        {total > 1 && (
          <>
            <button
              data-ui
              onClick={() => paginate(-1)}
              aria-label="Vorige foto"
              className="absolute left-2 top-1/2 z-10 hidden -translate-y-1/2 rounded-full bg-white/10 p-3 backdrop-blur transition hover:bg-white/25 active:scale-90 sm:block"
            >
              <HiOutlineChevronLeft className="h-7 w-7" />
            </button>
            <button
              data-ui
              onClick={() => paginate(1)}
              aria-label="Volgende foto"
              className="absolute right-2 top-1/2 z-10 hidden -translate-y-1/2 rounded-full bg-white/10 p-3 backdrop-blur transition hover:bg-white/25 active:scale-90 sm:block"
            >
              <HiOutlineChevronRight className="h-7 w-7" />
            </button>
          </>
        )}

        <AnimatePresence>
          {showHint && (
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-black/70 px-4 py-1.5 text-xs text-gray-200"
            >
              Veeg om te bladeren · dubbel tik om te zoomen
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      {/* thumbnails */}
      {total > 1 && (
        <div data-ui className="relative z-10 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-2">
          <div
            ref={thumbsRef}
            className="flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:justify-center"
          >
            {images.map((src, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                aria-label={`Foto ${i + 1}`}
                aria-current={i === index}
                className={`relative h-14 w-20 shrink-0 overflow-hidden rounded-lg border-2 transition sm:h-16 sm:w-24 ${
                  i === index ? "border-yellow-400 opacity-100 scale-105" : "border-transparent opacity-50 hover:opacity-90"
                }`}
              >
                <img src={src} alt="" loading="lazy" draggable={false} className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        </div>
      )}
    </motion.div>,
    document.body
  );
}
