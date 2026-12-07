import { AnimalCharacter } from "@/components/animals/AnimalCharacter";

export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-[70vh] flex-col items-center justify-center bg-warm-cream px-5 py-24 text-center text-charcoal"
    >
      <div className="flex flex-col items-center gap-4">
        <div className="flex items-end gap-3">
          {/* Three sequential paw prints */}
          <svg viewBox="0 0 84 24" className="h-5 w-16 text-shelter-orange" fill="currentColor" aria-hidden="true">
            <circle cx="12" cy="14" r="3.2" opacity="0.4" />
            <circle cx="42" cy="10" r="3.4" opacity="0.7" />
            <circle cx="72" cy="14" r="3.6" opacity="1" />
          </svg>
          <AnimalCharacter
            species="cat"
            behavior="walking"
            tone="cream"
            className="h-16 w-20"
          />
        </div>
        <p className="font-hand text-2xl font-bold text-charcoal">
          Getting the shelter ready…
        </p>
      </div>
    </div>
  );
}
