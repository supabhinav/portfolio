import Link from "next/link";
export default function NotFound() {
  return (
    <div className="grid min-h-[80vh] place-items-center px-6 text-center">
      <div>
        <p className="font-mono text-sm text-accent">404 · out of distribution</p>
        <h1 className="mt-4 text-5xl font-semibold">This page isn&apos;t in the training set.</h1>
        <Link href="/" className="mt-8 inline-block rounded-full bg-fg px-6 py-3 text-sm text-bg">Back home</Link>
      </div>
    </div>
  );
}
