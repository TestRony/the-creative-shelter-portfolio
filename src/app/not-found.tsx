import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { AnimalCharacter } from "@/components/animals/AnimalCharacter";

export default function NotFound() {
  return (
    <main
      id="main-content"
      data-section-theme="cream"
      className="flex min-h-screen flex-col items-center justify-center bg-warm-cream px-5 py-28 text-center text-charcoal"
    >
      <div className="mx-auto max-w-xl">
        <span className="font-hand text-2xl font-bold text-shelter-orange">
          404 · Wrong Doorway
        </span>

        {/* Lost Cat Illustration */}
        <div className="mx-auto my-8 flex h-44 w-44 items-center justify-center rounded-full border-2 border-dashed border-charcoal/20 bg-pure-white/70">
          <AnimalCharacter
            species="cat"
            behavior="curious"
            tone="cream"
            lookDirection="left"
            className="h-32 w-36"
          />
        </div>

        <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
          Oops! This little cat wandered into the wrong room.
        </h1>

        <p className="mt-4 text-base text-charcoal/75">
          The page or shelter room you were looking for doesn&apos;t exist or
          may have moved.
        </p>

        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2.5 rounded-full bg-shelter-orange px-7 py-3.5 font-display text-sm font-bold text-charcoal transition-transform hover:scale-[1.03] active:scale-[0.98]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Take me back to the shelter.</span>
        </Link>
      </div>
    </main>
  );
}
