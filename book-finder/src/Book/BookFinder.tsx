import axios from "axios";
import React, { useEffect, useState } from "react";
import { ClipLoader } from "react-spinners";
import { motion, AnimatePresence } from "framer-motion";

function BookFinder(props: any) {
  const [Data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (props.query && props.query.trim() !== "") {
      getBookData();
    }
  }, [props.query]);

  async function getBookData(): Promise<any> {
    setLoading(true);
    try {
      const res = await axios.get(
        `https://openlibrary.org/search.json?title=${props.query}`
      );

      if (res.data.numFound > 0) {
        setData(res.data.docs.slice(0, 12)); // limit to 12 results
      } else {
        setData([]);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
      setData([]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br mt-4 from-blue-50 to-indigo-100 p-6">
      {/* 🌀 Loader Overlay */}
      <AnimatePresence>
        {loading && (
          <motion.div
            className="fixed inset-0 flex flex-col items-center justify-center bg-black/60 backdrop-blur-sm z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <ClipLoader color="#60A5FA" size={90} />
            <motion.p
              className="text-white mt-6 text-lg sm:text-xl md:text-2xl font-semibold animate-pulse text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              Searching the library for “{props.query}” 📚
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 📚 Books Grid */}
      {!loading && Data.length > 0 && (
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          {Data.map((book: any, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="group border border-white/40 rounded-2xl shadow-md hover:shadow-xl hover:scale-[1.02] transition-transform duration-300 bg-white/80 backdrop-blur-sm p-4 flex gap-5 items-center"
            >
              {/* Book cover */}
              {book.cover_i ? (
                <img
                  src={`https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`}
                  alt={book.title}
                  className="w-24 h-32 object-cover rounded-xl group-hover:scale-105 transition-transform duration-300"
                />
              ) : (
                <div className="w-24 h-32 bg-gray-200 flex items-center justify-center text-sm text-gray-500 rounded-xl">
                  No Cover
                </div>
              )}

              {/* Book info */}
              <div className="flex flex-col justify-between h-full">
                <h2 className="text-lg md:text-xl font-bold text-gray-800 group-hover:text-blue-600 transition-colors">
                  {book.title}
                </h2>
                <p className="text-sm text-gray-700 mt-1">
                  ✍️ {book.author_name ? book.author_name.join(", ") : "Unknown"}
                </p>
                <p className="text-sm text-gray-500 mt-2">
                  📅 {book.first_publish_year || "N/A"}
                </p>
                {book.language && (
                  <p className="text-xs text-gray-400 mt-1 uppercase">
                    🌐 {book.language.join(", ")}
                  </p>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* 😕 No Results */}
      {!loading && Data.length === 0 && props.query && (
        <div className="flex flex-col items-center justify-center h-96 text-gray-600">
          <p className="text-2xl font-semibold mb-2">😕 No results found</p>
          <p className="text-sm text-gray-500">
            Try searching for another title!
          </p>
        </div>
      )}
    </div>
  );
}

export default React.memo(BookFinder);
