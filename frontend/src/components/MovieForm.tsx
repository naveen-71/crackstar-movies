import React, { useEffect, useState } from "react";
import axios from "axios";

interface Movie {
  id?: number;
  name: string;
  director: string;
  year: string;
  language: string;
  link: string;
  type: "Movie" | "TV Show";
}

interface Props {
  addMovie: (movie: Movie) => void;
  updateMovie: (movie: Movie) => void;
  editingMovie: Movie | null;
}

const MovieForm: React.FC<Props> = ({ addMovie, updateMovie, editingMovie }) => {
  const [formData, setFormData] = useState<Movie>({
    name: "",
    director: "",
    year: "",
    language: "",
    link: "",
    type: "Movie",
  });

  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (editingMovie) {
      setFormData(editingMovie);
    }
  }, [editingMovie]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const resetForm = () => {
    setFormData({
      name: "",
      director: "",
      year: "",
      language: "",
      link: "",
      type: "Movie",
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const { name, director, year, language, link, type } = formData;
    if (!name || !director || !year || !language || !link) {
      alert("Please fill all fields before submitting.");
      return;
    }

    try {
      setSubmitting(true);
      if (editingMovie && editingMovie.id) {
        const res = await axios.put(`http://localhost:4000/api/entries/${editingMovie.id}`, formData);
        updateMovie(res.data);
      } else {
        const res = await axios.post("http://localhost:4000/api/entries", formData);
        addMovie(res.data);
      }
      resetForm();
    } catch (error) {
      console.error("Error submitting entry:", error);
      alert("Error submitting entry. Please check your backend connection.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
  onSubmit={handleSubmit}
  className="flex flex-col gap-4 p-6 rounded-2xl bg-gradient-to-br from-gray-900 via-blue-950 to-black text-white shadow-2xl backdrop-blur-md transition-transform hover:scale-[1.01] duration-300 border border-blue-800/40"
>
  <input
    type="text"
    name="name"
    value={formData.name}
    onChange={handleChange}
    placeholder="Movie / TV Show Name"
    className="px-4 py-2 border border-blue-800 rounded-lg bg-black/40 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
  />
  <input
    type="text"
    name="director"
    value={formData.director}
    onChange={handleChange}
    placeholder="Director Name"
    className="px-4 py-2 border border-blue-800 rounded-lg bg-black/40 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
  />
  <input
    type="text"
    name="year"
    value={formData.year}
    onChange={handleChange}
    placeholder="Release Year"
    className="px-4 py-2 border border-blue-800 rounded-lg bg-black/40 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
  />
  <input
    type="text"
    name="language"
    value={formData.language}
    onChange={handleChange}
    placeholder="Language"
    className="px-4 py-2 border border-blue-800 rounded-lg bg-black/40 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
  />
  <input
    type="text"
    name="link"
    value={formData.link}
    onChange={handleChange}
    placeholder="Movie Link (https://...)"
    className="px-4 py-2 border border-blue-800 rounded-lg bg-black/40 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
  />
  <select
    name="type"
    value={formData.type}
    onChange={handleChange}
    className="px-4 py-2 border border-blue-800 rounded-lg bg-black/40 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
  >
    <option value="Movie" className="bg-gray-800">Movie</option>
    <option value="TV Show" className="bg-gray-800">TV Show</option>
  </select>
  <button
    type="submit"
    disabled={submitting}
    className="mt-2 px-4 py-2 font-semibold rounded-lg bg-gradient-to-r from-blue-700 to-indigo-900 hover:opacity-90 text-white shadow-lg transition duration-300"
  >
    {submitting ? "Saving..." : editingMovie ? "Update Entry" : "Add Entry"}
  </button>
</form>

  );
};

export default MovieForm;
