
import { useState, type SubmitEvent } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { MapPinSearchIcon, Minimize2 } from "@animateicons/react/lucide";

const Search = () => {
  const [search, setSearch] = useState("");
  const [, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const handleClearSearch = () => {
    setSearch("");
    setSearchParams({});
  };

  const handleSearch = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const searchQuery = formData.get("search")?.toString().trim();

    if (!searchQuery) return;

    navigate(`/walks?search=${encodeURIComponent(searchQuery)}`);
    setSearch("");
  };

  const formStyles = "flex w-52.5 sm:w-full items-stretch overflow-visible rounded-xl border border-[#41533b]/45 bg-white/60 shadow-sm transition-colors focus-within:border-[#41533b]/70 focus-within:ring-2 focus-within:ring-[#41533b]/25";
  const inputStyles = "h-9.5 sm:h-10 min-w-0 flex-1 bg-transparent px-3 sm:px-4 text-[#41533b] font-mono text-[12px] sm:text-base placeholder:text-[#41533b]/60 focus:outline-none";
  const clearButtonStyles = "inline-flex h-9.5 sm:h-10 w-9 shrink-0  items-center justify-center border-l border-[#41533b]/20 text-[#41533b]/70 transition-colors hover:bg-[#41533b]/10 hover:text-[#41533b] focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#41533b]";
  const submitButtonStyles = "inline-flex h-9.5 sm:h-10 w-11 shrink-0 rounded-tr-xl rounded-br-xl items-center justify-center border-l border-[#41533b]/30 bg-white/35 text-[#41533b] transition-colors hover:bg-white/80 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#41533b]";

  return (
    <section>
      <form onSubmit={handleSearch} className={formStyles}
      >
        <label htmlFor="walk-search" className="sr-only">
          Search walks
        </label>

        <input type="search" name="search" id="walk-search" value={search}
          placeholder="Search walks..."
          onChange={(e) => setSearch(e.target.value)}
          className={inputStyles}
        />

        <div aria-label="clear button" className="group relative flex shrink-0">
          <button type="button" aria-label="Clear search"
            onClick={handleClearSearch} className={clearButtonStyles}
          >
            <Minimize2 size={16} />
          </button>
          <span role="tooltip"
            className="pointer-events-none invisible absolute left-1/2 top-full
              z-999 mt-2 -translate-x-1/2 whitespace-nowrap font-mono tracking-wider
              rounded-md border border-white/30 bg-[#41533b] px-3 py-2 
              text-sm font-semibold text-white shadow-lg opacity-0 transition-all duration-200
              group-hover:visible group-hover:opacity-100
              group-focus-within:visible group-focus-within:opacity-100"
          >
            Clear search
          </span>
        </div>

        <div aria-label="clear button" className="group relative flex shrink-0">
          <button type="submit" aria-label="Search"
            className={submitButtonStyles}
          >
            <MapPinSearchIcon size={20} className="block" />
          </button>
          <span role="tooltip"
            className="pointer-events-none invisible absolute left-1/2 top-full
              z-999 mt-2 -translate-x-1/2 whitespace-nowrap font-mono tracking-wider
              rounded-md border border-white/30 bg-[#41533b] px-3 py-2 
              text-sm font-semibold text-white shadow-lg opacity-0 transition-all duration-200
              group-hover:visible group-hover:opacity-100
              group-focus-within:visible group-focus-within:opacity-100"
          >
            Search
          </span>
        </div>
      </form>
    </section>
  );
};

export default Search;