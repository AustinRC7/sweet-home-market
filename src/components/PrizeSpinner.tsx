import { useRef, useState } from "react";

/** A small prize picture you can drag to twirl, tap to spin, and double-tap to pop. Vertical swipes still scroll the page. */
export function PrizeSpinner({ src, name }: { src: string; name: string }) {
  const [rot, setRot] = useState({ x: 0, y: 0 });
  const [scale, setScale] = useState(1);
  const [dragging, setDragging] = useState(false);
  const start = useRef<{ px: number; py: number; x: number; y: number; moved: boolean } | null>(null);

  return (
    <div className="mx-auto grid size-56 place-items-center [perspective:900px]">
      <button
        type="button"
        aria-label={`Twirl the ${name}`}
        className="size-48 cursor-grab touch-pan-y select-none rounded-full outline-hidden focus-visible:ring-3 focus-visible:ring-ring active:cursor-grabbing"
        onPointerDown={(e) => {
          start.current = { px: e.clientX, py: e.clientY, x: rot.x, y: rot.y, moved: false };
          setDragging(true);
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          const s = start.current;
          if (!s) return;
          const dx = e.clientX - s.px, dy = e.clientY - s.py;
          if (Math.abs(dx) > 4) s.moved = true;
          setRot({ y: s.y + dx * 0.8, x: Math.max(-35, Math.min(35, s.x - dy * 0.3)) });
        }}
        onPointerUp={() => {
          const s = start.current;
          start.current = null;
          setDragging(false);
          if (s && !s.moved) setRot((r) => ({ x: 0, y: r.y + 360 }));
          else setRot((r) => ({ ...r, x: 0 }));
        }}
        onPointerCancel={() => { start.current = null; setDragging(false); }}
        onDoubleClick={() => { setScale(1.3); setTimeout(() => setScale(1), 350); }}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") setRot((r) => ({ ...r, y: r.y - 30 }));
          if (e.key === "ArrowRight") setRot((r) => ({ ...r, y: r.y + 30 }));
        }}
      >
        <img
          src={src}
          alt={name}
          draggable={false}
          loading="lazy"
          width={1024}
          height={1024}
          className="pointer-events-none size-full object-contain drop-shadow-2xl motion-safe:animate-[prize-float_4s_ease-in-out_infinite]"
          style={{
            transform: `rotateX(${rot.x}deg) rotateY(${rot.y}deg) scale(${scale})`,
            transition: dragging ? "none" : "transform 0.7s cubic-bezier(.2,.9,.3,1.3)",
          }}
        />
      </button>
    </div>
  );
}
