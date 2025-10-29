import { useState, useCallback } from "react";
import { Search } from "lucide-react";
import BookFinder from "../Book/BookFinder";

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  // 🧠 Smart formatter for "thegameofthrones" -> "The Game Of Thrones"
  const formatQuery = (text:string) => {
    if (!text) return "";

    let formatted = text.trim();

    // If the whole thing is lowercase or uppercase -> split into possible words
    if (/^[a-z]+$/.test(formatted) || /^[A-Z]+$/.test(formatted)) {
      // Insert space before capital letters (none here, so next step)
      formatted = formatted.replace(/([a-z])([A-Z])/g, "$1 $2");

      // Try to split into chunks of common English-length words (heuristic)
      formatted = formatted.replace(/([a-z]{3,6})(?=[a-z])/g, "$1 ");
    } else {
      // Handle camelCase or PascalCase
      formatted = formatted.replace(/([a-z])([A-Z])/g, "$1 $2");
    }

    // Capitalize first letter of each word
    formatted = formatted
      .split(/\s+/)
      .map(
        (word) =>
          word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
      )
      .join(" ");

    return formatted;
  };

  const handleSubmit = useCallback(
    (e:any) => {
      e.preventDefault();
      const formatted = formatQuery(query);
      setSearchTerm(formatted);
    },
    [query]
  );

  return (
    <div>
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md mx-auto mt-4 flex items-center gap-2 p-2 bg-white rounded-2xl shadow-md border border-gray-200 transition-all duration-200 focus-within:ring-2 focus-within:ring-blue-500"
      >
        <input
          type="text"
          placeholder="Search..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="flex-grow px-4 py-2 text-gray-800 rounded-xl outline-none text-sm sm:text-base"
        />
        <button
          type="submit"
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-medium transition-all duration-200"
        >
          <Search className="w-4 h-4" />
          <span className="hidden sm:inline">Search</span>
        </button>
      </form>
     
      <div className="max-w-2xl mx-auto mt-4 mb-5 p-4 bg-blue-100 border border-blue-300 text-blue-800 rounded-lg shadow-sm text-center">
        💡 <span className="font-semibold">Tip:</span> Use spaces between words
        for accurate results.<br />
        Example: Type{" "}
        <span className="font-semibold text-green-700">
          The Lord Of Rings
        </span>{" "}
        instead of{" "}
        <span className="font-semibold text-red-600">thelordofrings</span>.
      </div>
     
      {searchTerm && <BookFinder query={searchTerm} />}
    </div>
  );
}
