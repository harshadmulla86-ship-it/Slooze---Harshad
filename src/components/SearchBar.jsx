import React, { useState } from "react";

const SearchBar = () => {
  const [query, setQuery] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    alert(`Searching for: ${query}`);
  };

  return (
    <div className="flex justify-center mb-12 mt-6">
      <form
        onSubmit={handleSearch}
        className="flex items-center bg-white dark:bg-gray-800 shadow rounded-lg overflow-hidden w-full max-w-2xl"
      >
        <input
          type="text"
          className="w-full px-4 py-2 outline-none bg-transparent text-gray-900 dark:text-gray-200"
          placeholder="Search restaurants, menus, or features..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button
          type="submit"
          className="bg-cyan-600 text-white px-6 py-2 hover:bg-cyan-700 transition"
        >
          Search
        </button>
      </form>
    </div>
  );
};

export default SearchBar;
