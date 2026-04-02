import { useEffect, useState } from "react";
import { FaMagnifyingGlass, FaXmark } from "react-icons/fa6";

const SearchBar = ({
  onSearch,
  placeholder = "Search...",
  debounceDelay = 500,
  value,
}) => {
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    if (typeof value === "string") {
      setSearchTerm(value);
    }
  }, [value]);

  const handleChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);

    // Debounce search
    clearTimeout(handleChange.debounceTimer);
    handleChange.debounceTimer = setTimeout(() => {
      onSearch(value);
    }, debounceDelay);
  };

  const handleClear = () => {
    setSearchTerm("");
    onSearch("");
  };

  return (
    <div className="relative">
      <input
        type="text"
        value={searchTerm}
        onChange={handleChange}
        placeholder={placeholder}
        className="w-full px-4 py-2 pl-10 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
      />
      <span className="absolute left-3 top-2.5 text-gray-400"><FaMagnifyingGlass /></span>
      {searchTerm && (
        <button
          onClick={handleClear}
          className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-600"
        >
          <FaXmark />
        </button>
      )}
    </div>
  );
};

export default SearchBar;
