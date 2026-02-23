import { supabase } from "@/libs/supabase";

export default async function MoviePage({ params }: any) {
  const { data: movie } = await supabase
    .from('movies')
    .select('*')
    .eq('id', params.id)
    .single();

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold">{movie.title}</h1>

      <iframe
        className="w-full h-96 mt-4"
        src={`https://www.youtube.com/embed/${movie.trailer}`}
        allowFullScreen
      />

      <p className="mt-4 text-gray-300">{movie.description}</p>
    </div>
  );
}