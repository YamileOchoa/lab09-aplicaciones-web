'use client'
import { useState, useEffect } from 'react'
import axios from 'axios'

interface Movie {
  imdbID: string
  Title: string
  Year: string
  Type: string
  Poster: string
}

interface MovieDetail {
  Title: string
  Year: string
  Rated: string
  Released: string
  Runtime: string
  Genre: string
  Director: string
  Actors: string
  Plot: string
  Poster: string
  imdbRating: string
  Type: string
  Awards: string
  Language: string
  Country: string
}

const API_KEY = 'f1def80d'

export default function MovieSearch() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<Movie[]>([])
  const [loading, setLoading] = useState(false)
  const [selected, setSelected] = useState<MovieDetail | null>(null)
  const [loadingDetail, setLoadingDetail] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!query.trim()) { setResults([]); setError(''); return }
    const timeout = setTimeout(async () => {
      setLoading(true); setError('')
      try {
        const res = await axios.get(`https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(query)}`)
        if (res.data.Response === 'True') {
          setResults(res.data.Search || [])
        } else {
          setResults([])
          setError(res.data.Error || 'Sin resultados')
        }
      } catch { setError('Error al buscar') }
      setLoading(false)
    }, 500)
    return () => clearTimeout(timeout)
  }, [query])

  const openDetail = async (id: string) => {
    setLoadingDetail(true); setSelected(null)
    try {
      const res = await axios.get(`https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}`)
      setSelected(res.data)
    } catch { }
    setLoadingDetail(false)
  }

  const typeColor: Record<string, string> = {
    movie: 'bg-rose-500', series: 'bg-purple-500', episode: 'bg-orange-500'
  }

  return (
    <div>
      {/* Search bar */}
      <div className="relative mb-8">
        <input
          type="text"
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="🔍 Buscar película o serie..."
          className="w-full px-6 py-4 text-lg rounded-2xl border-4 border-white/30 bg-white/10 text-white placeholder-white/60 focus:outline-none focus:border-white/70 backdrop-blur transition"
        />
        {loading && (
          <div className="absolute right-4 top-1/2 -translate-y-1/2">
            <div className="animate-spin h-6 w-6 border-2 border-white border-t-transparent rounded-full"></div>
          </div>
        )}
      </div>

      {error && (
        <p className="text-center text-white/70 mb-6 text-lg">{error}</p>
      )}

      {/* Results grid */}
      {results.length > 0 && (
        <>
          <p className="text-white/70 mb-4 text-sm">{results.length} resultado(s) para &quot;{query}&quot;</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {results.map(movie => (
              <button
                key={movie.imdbID}
                onClick={() => openDetail(movie.imdbID)}
                className="group bg-white/10 backdrop-blur rounded-xl overflow-hidden border-2 border-white/20 hover:border-white/60 hover:scale-105 transition-all text-left"
              >
                {movie.Poster !== 'N/A' ? (
                  <img src={movie.Poster} alt={movie.Title} className="w-full aspect-[2/3] object-cover" />
                ) : (
                  <div className="w-full aspect-[2/3] bg-white/10 flex items-center justify-center text-4xl">🎬</div>
                )}
                <div className="p-3">
                  <p className="text-white font-semibold text-sm leading-tight line-clamp-2">{movie.Title}</p>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-white/60 text-xs">{movie.Year}</span>
                    <span className={`text-white text-xs px-2 py-0.5 rounded-full ${typeColor[movie.Type] || 'bg-gray-500'}`}>
                      {movie.Type}
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </>
      )}

      {/* Modal */}
      {(selected || loadingDetail) && (
        <div
          className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => !loadingDetail && setSelected(null)}
        >
          <div
            className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border-2 border-white/20 shadow-2xl"
            onClick={e => e.stopPropagation()}
          >
            {loadingDetail ? (
              <div className="flex items-center justify-center h-64">
                <div className="animate-spin h-12 w-12 border-4 border-rose-500 border-t-transparent rounded-full"></div>
              </div>
            ) : selected && (
              <>
                <div className="relative">
                  {selected.Poster !== 'N/A' ? (
                    <img src={selected.Poster} alt={selected.Title} className="w-full h-72 object-cover rounded-t-3xl" style={{objectPosition: 'top'}} />
                  ) : (
                    <div className="w-full h-48 bg-white/10 rounded-t-3xl flex items-center justify-center text-6xl">🎬</div>
                  )}
                  <button
                    onClick={() => setSelected(null)}
                    className="absolute top-4 right-4 bg-black/50 text-white w-10 h-10 rounded-full flex items-center justify-center hover:bg-black/80 transition text-xl"
                  >✕</button>
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-slate-900 to-transparent p-6">
                    <h2 className="text-white text-2xl font-bold">{selected.Title}</h2>
                    <div className="flex gap-2 mt-2 flex-wrap">
                      <span className="bg-yellow-500 text-black text-xs font-bold px-2 py-1 rounded-full">⭐ {selected.imdbRating}</span>
                      <span className="bg-white/20 text-white text-xs px-2 py-1 rounded-full">{selected.Year}</span>
                      <span className="bg-white/20 text-white text-xs px-2 py-1 rounded-full">{selected.Runtime}</span>
                      <span className={`text-white text-xs px-2 py-1 rounded-full ${typeColor[selected.Type] || 'bg-gray-500'}`}>{selected.Type}</span>
                    </div>
                  </div>
                </div>
                <div className="p-6 space-y-4">
                  <div className="flex flex-wrap gap-2">
                    {selected.Genre.split(', ').map(g => (
                      <span key={g} className="bg-rose-500/30 text-rose-200 text-xs px-3 py-1 rounded-full border border-rose-500/50">{g}</span>
                    ))}
                  </div>
                  <p className="text-white/80 text-sm leading-relaxed">{selected.Plot}</p>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    {selected.Director !== 'N/A' && <div><p className="text-white/50 text-xs">Director</p><p className="text-white">{selected.Director}</p></div>}
                    {selected.Actors !== 'N/A' && <div><p className="text-white/50 text-xs">Actores</p><p className="text-white text-xs">{selected.Actors}</p></div>}
                    {selected.Language !== 'N/A' && <div><p className="text-white/50 text-xs">Idioma</p><p className="text-white">{selected.Language}</p></div>}
                    {selected.Country !== 'N/A' && <div><p className="text-white/50 text-xs">País</p><p className="text-white">{selected.Country}</p></div>}
                  </div>
                  {selected.Awards !== 'N/A' && (
                    <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-xl p-3">
                      <p className="text-yellow-400 text-xs font-semibold">🏆 Premios</p>
                      <p className="text-yellow-200 text-sm mt-1">{selected.Awards}</p>
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
