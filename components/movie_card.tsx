import Link from 'next/link';

export default function MovieCard({ title, image, slug }: any) {
  return (
    <Link href={`/movie/${slug}`}>
      <div className="bg-gray-900 text-white rounded overflow-hidden hover:scale-105 transition">
        <img src={image} className="w-full h-[220px] object-cover" />
        <h3 className="p-2 text-sm font-semibold">{title}</h3>
      </div>
    </Link>
  );
}
