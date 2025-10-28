import React, { useEffect, useState } from "react";
import axios from "axios";
import MovieForm from "./components/MovieForm";
import MovieTable from "./components/MovieTable";

export interface Movie {
  id?: number;
  name: string;
  type: string;
  director: string;
  year: string;
  language: string;
  link: string;
}

const App: React.FC = () => {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [editingMovie, setEditingMovie] = useState<Movie | null>(null);

  const fetchMovies = async () => {
    try {
      const res = await axios.get("http://localhost:4000/api/entries");
      setMovies(res.data);
    } catch (err) {
      console.error("Error fetching movies:", err);
    }
  };

  useEffect(() => {
    fetchMovies();
  }, []);

  const handleAddMovie = async (formData: Movie) => {
    try {
      const res = await axios.post(
        "http://localhost:4000/api/entries",
        formData
      );
      setMovies((prev) => [res.data, ...prev]);
    } catch (err) {
      console.error("Error adding movie:", err);
    }
  };

  const handleUpdateMovie = async (movie: Movie) => {
    if (!movie.id) return;
    try {
      const res = await axios.put(
        `http://localhost:4000/api/entries/${movie.id}`,
        movie
      );
      setMovies((prev) => prev.map((m) => (m.id === movie.id ? res.data : m)));
      setEditingMovie(null);
    } catch (err) {
      console.error("Error updating movie:", err);
    }
  };

  const handleDeleteMovie = async (id: number) => {
    try {
      await axios.delete(`http://localhost:4000/api/entries/${id}`);
      setMovies((prev) => prev.filter((m) => m.id !== id));
    } catch (err) {
      console.error("Error deleting movie:", err);
    }
  };

  const handleEdit = (movie: Movie) => {
    setEditingMovie(movie);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-start bg-gradient-to-br from-[#0f172a] via-[#312e81] to-[#9333ea] p-6">
  <div className="w-full max-w-5xl bg-white/15 backdrop-blur-2xl rounded-3xl shadow-[0_8px_40px_rgba(0,0,0,0.4)] p-8 mt-10 border border-white/10 animate-fadeIn">
    <h1 className="text-center text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-purple-300 to-indigo-400 drop-shadow-md mb-8 tracking-wide">
      Crackstar Movies
    </h1>

    <div className="mb-10">
      <MovieForm
        addMovie={handleAddMovie}
        updateMovie={handleUpdateMovie}
        editingMovie={editingMovie}
      />
    </div>

    <div className="border-b border-white/20 my-6"></div>

    <div className="text-center text-3xl font-semibold text-white mb-3 drop-shadow-md">
      🎬 Movies and TV Shows
    </div>

    <MovieTable
      movies={movies}
      onEdit={handleEdit}
      onDelete={handleDeleteMovie}
    />
  </div>

  <div className="fixed inset-0 -z-10 overflow-hidden">
    <div className="absolute top-10 left-0 w-72 h-72 bg-fuchsia-600/30 rounded-full blur-[120px] animate-float"></div>
    <div className="absolute bottom-10 right-0 w-96 h-96 bg-cyan-400/30 rounded-full blur-[120px] animate-float-delayed"></div>
    <div className="absolute bottom-0 left-1/3 w-64 h-64 bg-violet-500/30 rounded-full blur-[120px] opacity-70"></div>
  </div>
</div>

  );
};

export default App;
