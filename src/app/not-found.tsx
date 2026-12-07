import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-surface flex flex-col items-center justify-center p-6 text-center">
      <div className="font-mono text-xs text-secondary tracking-widest uppercase mb-4">
        [ 404 // TELEMETRY LOST ]
      </div>
      <h1 className="font-display-hero text-5xl sm:text-7xl font-extrabold text-on-surface mb-4">
        OUT OF BOUNDS
      </h1>
      <p className="font-grotesk text-base text-on-surface-variant max-w-md mb-8">
        The requested digital coordinates could not be resolved by our core system.
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 px-6 py-3 bg-primary-container text-on-primary-container font-display-hero text-sm font-bold rounded-xl shadow-glow-primary hover:bg-primary transition-all"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Return to Home Base</span>
      </Link>
    </div>
  );
}

