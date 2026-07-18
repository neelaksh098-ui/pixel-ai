import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-space-950 px-6 text-center">
      <h1 className="font-display text-6xl font-semibold text-gradient">404</h1>
      <p className="mt-3 text-white/60">This page drifted off somewhere.</p>
      <Link
        href="/"
        className="mt-6 rounded-xl bg-pixel-grad px-6 py-3 text-sm font-semibold text-space-950"
      >
        Back to Pixel
      </Link>
    </div>
  );
}
