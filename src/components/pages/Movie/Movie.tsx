import React, { useEffect, useState } from 'react';

interface Movie {
  name: string;
  genre: string;
  rating: number;
  img: string;
}

export default function Movies() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [form, setForm] = useState<Movie>({
    name: '',
    genre: '',
    rating: 0,
    img: '',
  });

  // Load from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('movies');
    if (saved) setMovies(JSON.parse(saved));
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem('movies', JSON.stringify(movies));
  }, [movies]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: name === 'rating' ? Number(value) : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setMovies((prev) => [...prev, form]);
    setForm({ name: '', genre: '', rating: 0, img: '' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-tr from-yellow-50 to-white px-4 md:px-16 py-10">
      <h1 className="text-3xl font-bold text-center mb-10">🎬 Movies Collection</h1>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Movie Name"
          className="border p-2 rounded"
          required
        />
        <input
          name="genre"
          value={form.genre}
          onChange={handleChange}
          placeholder="Genre"
          className="border p-2 rounded"
          required
        />
        <input
          name="rating"
          type="number"
          min="0"
          max="10"
          step="0.1"
          value={form.rating}
          onChange={handleChange}
          placeholder="Rating"
          className="border p-2 rounded"
          required
        />
        <input
          name="img"
          value={form.img}
          onChange={handleChange}
          placeholder="Image URL"
          className="border p-2 rounded"
          required
        />
        <button className="bg-yellow-500 text-white py-2 px-4 rounded col-span-full md:col-span-1 hover:bg-yellow-600 transition">
          Add Movie
        </button>
      </form>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {movies.map((movie, idx) => (
          <div
            key={idx}
            className="bg-white shadow-lg rounded-2xl overflow-hidden hover:shadow-2xl transition duration-300 border border-gray-200"
          >
            <img
              src={movie.img}
              alt={`${movie.name} poster`}
              className="h-60 w-full object-cover"
            />
            <div className="p-5 space-y-2">
              <h2 className="text-xl font-bold text-yellow-800">{movie.name}</h2>
              <p className="text-sm text-gray-500">
                <span className="font-medium text-gray-700">Genre:</span> {movie.genre}
              </p>
              <p className="text-sm text-gray-500">
                <span className="font-medium text-gray-700">Rating:</span> {movie.rating}/10
              </p>
              <button className="mt-3 w-full bg-yellow-600 text-white py-2 rounded-xl hover:bg-yellow-700 transition">
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
