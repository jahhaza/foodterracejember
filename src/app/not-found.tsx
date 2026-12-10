import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-xl flex-col items-center justify-center px-6 pt-32 text-center">
      <p className="text-8xl">🍽️</p>
      <h1 className="mt-6 font-display text-5xl font-extrabold">Piringnya kosong…</h1>
      <p className="mt-3 text-ink-500">Halaman yang kamu cari tidak ada. Mungkin sudah habis dimakan.</p>
      <Link href="/" className="mt-8 rounded-full bg-brand-500 px-7 py-4 font-bold text-white hover:bg-brand-600">
        Kembali ke beranda
      </Link>
    </div>
  );
}
