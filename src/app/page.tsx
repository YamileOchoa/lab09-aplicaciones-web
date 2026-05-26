import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 flex flex-col items-center justify-center p-8">
      <h1 className="text-5xl font-bold text-white mb-4 text-center">
        🚀 Next.js Lab S09
      </h1>
      <p className="text-slate-400 mb-12 text-lg text-center">
        Introducción a Next.js — CSR y SSR
      </p>
      <div className="grid md:grid-cols-3 gap-6 w-full max-w-4xl">
        <Link href="/pokemon-csr" className="group bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl p-6 text-white shadow-xl hover:scale-105 transition-transform">
          <div className="text-4xl mb-3">🎮</div>
          <h2 className="text-xl font-bold mb-1">Pokémon CSR</h2>
          <p className="text-blue-100 text-sm">Client-Side Rendering</p>
        </Link>
        <Link href="/pokemon-ssr" className="group bg-gradient-to-br from-green-500 to-teal-600 rounded-2xl p-6 text-white shadow-xl hover:scale-105 transition-transform">
          <div className="text-4xl mb-3">⚡</div>
          <h2 className="text-xl font-bold mb-1">Pokémon SSR</h2>
          <p className="text-green-100 text-sm">Server-Side Rendering</p>
        </Link>
        <Link href="/weather" className="group bg-gradient-to-br from-sky-400 to-indigo-600 rounded-2xl p-6 text-white shadow-xl hover:scale-105 transition-transform">
          <div className="text-4xl mb-3">☁️</div>
          <h2 className="text-xl font-bold mb-1">Dashboard Clima</h2>
          <p className="text-sky-100 text-sm">Híbrido CSR + SSR</p>
        </Link>
      </div>
      <div className="mt-6 w-full max-w-4xl">
        <Link href="/movies" className="block bg-gradient-to-br from-rose-500 to-orange-500 rounded-2xl p-6 text-white shadow-xl hover:scale-105 transition-transform text-center">
          <div className="text-4xl mb-3">🎬</div>
          <h2 className="text-xl font-bold mb-1">Galería de Películas y Series</h2>
          <p className="text-rose-100 text-sm">Tarea Integradora — OMDb API</p>
        </Link>
      </div>
    </div>
  );
}
