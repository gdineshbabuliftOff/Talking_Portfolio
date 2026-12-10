import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="grid min-h-[100svh] place-items-center bg-void px-6 text-center">
      <div>
        <p className="eyebrow">Error 404</p>
        <h1 className="mt-6 text-[clamp(4rem,14vw,12rem)] display">Lost signal.</h1>
        <p className="mt-4 text-mist">This page doesn&apos;t exist.</p>
        <Link href="/" className="mt-10 inline-flex rounded-full bg-snow px-7 py-4 text-sm font-medium text-void hover:bg-cyan">
          Back to the portfolio
        </Link>
      </div>
    </main>
  );
}
