/** Suspense fallback shown while the lazy-loaded 3D canvas chunk streams in. */
export default function Loader() {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-ink">
      <div className="flex flex-col items-center gap-4">
        <div className="relative h-14 w-14">
          <div className="absolute inset-0 animate-spin-slow rounded-full border border-neon-emerald/30 border-t-neon-emerald" />
          <div className="absolute inset-2 animate-spin-slow rounded-full border border-neon-aqua/30 border-b-neon-aqua [animation-direction:reverse]" />
        </div>
        <span className="font-display text-[10px] uppercase tracking-mega text-mist">
          Initializing
        </span>
      </div>
    </div>
  );
}
