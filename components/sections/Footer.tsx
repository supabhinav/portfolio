import { profile } from "@/data/content";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-10 text-sm text-muted md:flex-row">
        <p>© {new Date().getFullYear()} {profile.name}. Designed and built by me.</p>
        <p className="font-mono text-xs">Press <kbd className="rounded border border-line px-1.5 py-0.5">Ctrl K</kbd> to navigate</p>
      </div>
    </footer>
  );
}
