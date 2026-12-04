import { MapPinSearchIcon, Minimize2 } from "@animateicons/react/lucide";
import { useState, type ChangeEvent } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

const Search = () => {
  const [search, setSearch] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  if (!searchParams) return;

  const handleClearSearch = () => {
    setSearch("");
    setSearchParams({});
  };

  const handleSearch = async (e: ChangeEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const search = formData.get("search")?.toString().trim();

    if (!search) return;
    
    navigate(`/walks?search=${encodeURIComponent(search)}`);
    setSearch("");
  };

  return (
    <>
      <section>
        <form onSubmit={handleSearch}
          className="flex w-52.5 sm:w-full bg-white/60 rounded-lg items-center overflow-hidden
            focus-within:ring-2 focus-within:ring-white/80"
        >
          <label htmlFor="" className="inline-flex justify-between">
            <input type="search" name="search" id="search" 
              value={search}
              placeholder="Search walks..." 
              onChange={e => setSearch(e.target.value)}
              className="mx-5 text-[#41533b] font-mono text-[12px] sm:text-base
              focus:outline-none focus:ring-0 focus:border-transparent w-30"
            />
            <button type="button" onClick={handleClearSearch}>
              <Minimize2 size={16} className="relative right-1" />
            </button>
          </label>
          <button type="submit" 
            className="bg-white/30 pl-1 pr-4 py-1 sm:py-1.5 rounded-tr-lg rounded-br-lg"
          >
            <MapPinSearchIcon className="text-[#41533b] align-middle"/>
          </button>
        </form>
      </section>
    </>
  )
}

export default Search;