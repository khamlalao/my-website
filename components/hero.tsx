export default function Hero() {
  return (
    <section
      className="h-[200px] bg-cover bg-center flex items-end"
      style={{ backgroundImage: "url('/tom-jerry.jpg')" }}
    >
      <div className="bg-black/70 w-full p-6 text-white">
        <h1 className="text-3xl font-bold">Tom & Jerry (2021)</h1>
        <p className="text-gray-300 mt-1">Animation • Comedy • Family</p>

        <a
          href="/movie/tom-and-jerry-2021"
          className="inline-block mt-4 bg-red-600 hover:bg-red-700 px-6 py-2 rounded"
        >
          ▶ Watch Now
        </a>
      </div>
    </section>
  );
}
