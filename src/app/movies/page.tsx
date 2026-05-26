import axios from 'axios'
import MovieSearch from './MovieSearch'

interface Movie {
  imdbID: string
  Title: string
  Year: string
  Type: string
  Poster: string
}

const API_KEY = 'f1def80d'

async function getPopularMovies(): Promise<Movie[]> {
  try {
    const searches = ['marvel', 'batman', 'star wars']
    const results = await Promise.all(
      searches.map(q => axios.get(`https://www.omdbapi.com/?apikey=${API_KEY}&s=${q}&type=movie`))
    )
    const movies: Movie[] = []
    const seen = new Set<string>()
    for (const res of results) {
      if (res.data.Response === 'True') {
        for (const m of res.data.Search || []) {
          if (!seen.has(m.imdbID) && m.Poster !== 'N/A') {
            seen.add(m.imdbID)
            movies.push(m)
          }
        }
      }
    }
    return movies.slice(0, 12)
  } catch {
    return []
  }
}

export default async function MoviesPage() {
  const popular = await getPopularMovies()

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-rose-950 to-slate-900">
      {/* Header */}
      <div className="bg-black/40 backdrop-blur border-b border-white/10 sticky top-0 z-10 px-8 py-4">
        <h1 className="text-white text-2xl font-bold">🎬 CineApp</h1>
      </div>

      <div className="max-w-7xl mx-auto px-8 py-10">
        {/* CSR search section */}
        <section className="mb-16">
          <div className="mb-6">
            <div className="inline-flex items-center gap-2 bg-blue-500/20 border border-blue-400/40 text-blue-300 text-xs px-3 py-1 rounded-full mb-3">
              <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
              CSR — Client-Side Rendering
            </div>
            <h2 className="text-white text-3xl font-bold">Buscar Películas y Series</h2>
            <p className="text-white/50 mt-1 text-sm">
              Búsqueda interactiva en tiempo real sin recargar la página. Los resultados llegan del cliente.
            </p>
          </div>
          <MovieSearch />
        </section>

        {/* SSR popular section */}
        <section>
          <div className="mb-6">
            <div className="inline-flex items-center gap-2 bg-green-500/20 border border-green-400/40 text-green-300 text-xs px-3 py-1 rounded-full mb-3">
              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
              SSR — Server-Side Rendering
            </div>
            <h2 className="text-white text-3xl font-bold">Películas Populares</h2>
            <p className="text-white/50 mt-1 text-sm">
              Esta lista fue renderizada en el servidor. El HTML llega listo al navegador — SEO friendly.
            </p>
          </div>

          {popular.length === 0 ? (
            <p className="text-white/50 text-center py-12">No se pudieron cargar las películas populares.</p>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {popular.map(movie => (
                <div key={movie.imdbID} className="bg-white/5 rounded-xl overflow-hidden border border-white/10">
                  <img src={movie.Poster} alt={movie.Title} className="w-full aspect-[2/3] object-cover" />
                  <div className="p-2">
                    <p className="text-white text-xs font-semibold line-clamp-2 leading-tight">{movie.Title}</p>
                    <p className="text-white/40 text-xs mt-1">{movie.Year}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Justification table */}
        <section className="mt-16 bg-white/5 backdrop-blur rounded-2xl border border-white/10 p-8">
          <h3 className="text-white text-xl font-bold mb-6">📋 Justificación de estrategias de renderizado</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/20">
                  <th className="text-white/70 text-left pb-3 pr-6">Sección</th>
                  <th className="text-white/70 text-left pb-3 pr-6">Estrategia</th>
                  <th className="text-white/70 text-left pb-3">Justificación</th>
                </tr>
              </thead>
              <tbody className="space-y-2">
                <tr className="border-b border-white/10">
                  <td className="text-white py-3 pr-6 font-medium">Películas populares</td>
                  <td className="py-3 pr-6"><span className="bg-green-500/20 text-green-300 px-2 py-1 rounded-full text-xs">SSR</span></td>
                  <td className="text-white/60 py-3">Contenido estático al cargar. Beneficia SEO y tiempo de carga inicial. No requiere interactividad.</td>
                </tr>
                <tr className="border-b border-white/10">
                  <td className="text-white py-3 pr-6 font-medium">Buscador</td>
                  <td className="py-3 pr-6"><span className="bg-blue-500/20 text-blue-300 px-2 py-1 rounded-full text-xs">CSR</span></td>
                  <td className="text-white/60 py-3">Input interactivo con debounce. Los resultados cambian con cada tecla — requiere estado del cliente.</td>
                </tr>
                <tr>
                  <td className="text-white py-3 pr-6 font-medium">Detalle / Modal</td>
                  <td className="py-3 pr-6"><span className="bg-blue-500/20 text-blue-300 px-2 py-1 rounded-full text-xs">CSR</span></td>
                  <td className="text-white/60 py-3">Se abre al hacer clic sin navegar. Fetch bajo demanda del cliente para no sobrecargar el servidor.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  )
}
