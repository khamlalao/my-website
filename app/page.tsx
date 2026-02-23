// app/page.js
import { supabase } from '@/libs/supabase';

export default async function Home() {
  // Fetch movies from Supabase
  const { data: movies, error } = await supabase.from('movies').select('*');

  if (error) {
    console.error('Supabase error:', error);
    return <p>Failed to load movies.</p>;
  }

  return (
    <main className="p-6 grid grid-cols-2 md:grid-cols-4 gap-6">
      {movies && movies.length > 0 ? (
        movies.map((movie) => (
          <div
            key={movie.id}
            className="bg-gray-900 rounded-xl overflow-hidden shadow-lg"
          >
            <img
              src={movie.poster || '/placeholder.png'}
              alt={movie.title}
              className="w-full h-64 object-cover"
            />
            <div className="p-3">
              <h2 className="font-bold text-white">{movie.title}</h2>
              <p className="text-yellow-400">⭐ {movie.rating}</p>
            </div>
          </div>
        ))
      ) : (
        <p>No movies found.</p>
      )}
    </main>
  );
}