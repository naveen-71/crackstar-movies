import React, { useEffect, useState } from "react";
import axios from "axios";

type Movie = {
  id: number;
  name: string;
  type: string;
  director: string;
  year: string;
  language: string;
  link: string;
};

interface Props {
  onEdit: (movie: Movie) => void;
  refreshKey: number;
}

const MovieTable: React.FC<Props> = ({ onEdit, refreshKey }) => {
  const [entries, setEntries] = useState<Movie[]>([]);

  useEffect(() => {
    const fetchEntries = async () => {
      try {
        const response = await axios.get("http://localhost:4000/api/entries");
        setEntries(Array.isArray(response.data) ? response.data : []);
      } catch (error) {
        console.error("Error fetching entries:", error);
      }
    };
    fetchEntries();
  }, [refreshKey]);

  return (
    <div className="overflow-x-auto mt-8">
  <table className="min-w-full bg-gradient-to-br from-gray-900 via-blue-950 to-black text-white rounded-2xl shadow-2xl overflow-hidden border border-blue-800/40">
    <thead className="bg-gradient-to-r from-blue-800 via-blue-700 to-indigo-900 text-white uppercase text-sm font-semibold tracking-wide">
      <tr>
        <th className="py-3 px-6 text-left">Title</th>
        <th className="py-3 px-6 text-left">Type</th>
        <th className="py-3 px-6 text-left">Director</th>
        <th className="py-3 px-6 text-left">Year</th>
        <th className="py-3 px-6 text-left">Language</th>
        <th className="py-3 px-6 text-left">Link</th>
        <th className="py-3 px-6 text-left">Actions</th>
      </tr>
    </thead>
    <tbody>
      {entries.length > 0 ? (
        entries.map((entry) => (
          <tr key={entry.id} className="border-b border-blue-900/40 hover:bg-blue-900/40 transition duration-300">
            <td className="py-3 px-6">{entry.name}</td>
            <td className="py-3 px-6">{entry.type}</td>
            <td className="py-3 px-6">{entry.director}</td>
            <td className="py-3 px-6">{entry.year}</td>
            <td className="py-3 px-6">{entry.language}</td>
            <td className="py-3 px-6">
              <a href={entry.link} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300 underline">
                {entry.link}
              </a>
            </td>
            <td className="py-3 px-6">
              <button
                onClick={() => onEdit(entry)}
                className="bg-gradient-to-r from-blue-600 to-indigo-700 hover:opacity-90 text-white px-4 py-1 rounded-lg shadow-md transition duration-200"
              >
                Edit
              </button>
            </td>
          </tr>
        ))
      ) : (
        <tr>
          <td colSpan={7} className="text-center py-4 text-gray-400 font-medium">
            No entries yet.
          </td>
        </tr>
      )}
    </tbody>
  </table>
</div>

  );
};

export default MovieTable;
