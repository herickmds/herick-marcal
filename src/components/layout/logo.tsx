import Link from "next/link";

export function Logo() {
  return (
    <Link href="/" className="inline-flex items-center gap-2.5 text-white" aria-label="Herick Marçal, página inicial">
      <span
        aria-hidden="true"
        className="grid h-8 w-8 place-items-center rounded-md bg-emerald-400 font-display text-sm font-semibold text-ink"
      >
        HM
      </span>
      <span className="font-display text-base font-medium tracking-tight">Herick Marçal</span>
    </Link>
  );
}
