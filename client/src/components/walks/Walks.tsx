import { useState } from "react";
import "mapbox-gl/dist/mapbox-gl.css";
import { FaTree } from "react-icons/fa6";
import { GiForkKnifeSpoon } from "react-icons/gi";
import { PiPersonSimpleHikeBold } from "react-icons/pi";
import { Link, useSearchParams } from "react-router-dom";
import useWalks from "../../hooks/useWalks";
import { LuTrees } from "react-icons/lu";
import Map from "../Map";
import { useThemeStore } from "../../store/themeStore";

const linkClass = "group flex w-full items-center justify-between rounded-md border border-[#41533b]/70 bg-[#41533b]/90 dark:bg-[#1D281E]/90 px-4 py-3 text-sm font-bold tracking-[0.15em] text-white dark:text-neutral-300 shadow-[3px_3px_3px_#41533b] inset-shadow-[0_0_10px_rgba(255,255,255,0.2)] transition-all duration-200 hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none hover:bg-[#34432f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#41533b]"

const Walks = () => {
  const [searchParams] = useSearchParams();
  const { data: walks = [], isPending, error } = useWalks();
  const [activeImages, setActiveImages] = useState<Record<string, number>>({});
  const theme = useThemeStore(state => state.theme);

  const searchTerm = searchParams.get("search") ?? "";
  const filteredWalks = walks.filter(walk => 
    walk.location.toLowerCase().includes(searchTerm?.toLowerCase()) ||
    walk.title.toLowerCase().includes(searchTerm?.toLowerCase())
  );
  const displayedWalks = searchTerm ? filteredWalks : walks;

  return (
    <>
      <section className='relative flex flex-col bg-[url("/images/background.webp")] 
        bg-no-repeat bg-left sm:bg-center lg:bg-right bg-cover text-center w-full no-select z-0'
      >
        <div className="pointer-events-none absolute inset-0 dark:bg-[#41533b]/70 z-5" />
        <article aria-label="Walks" className="z-10 flex flex-col items-center justify-center
          text-[#41533b] dark:text-neutral-300 space-y-10 backdrop-blur-lg border border-white dark:border-neutral-300/20
          w-full max-w-6xl mx-auto p-4 mb-10"
        >
          <h1 className="flex flex-col sm:flex-row text-3xl sm:text-5xl font-bold">
            <div className="flex flex-row gap-2 items-center">
              <FaTree className=""/>
              <GiForkKnifeSpoon className="-translate-x-2.5 " /> 
              <span>Walks</span>
            </div> 
          </h1>
          <h2 className="max-w-6xl font-medium tracking-wider">
            Here is a list of the walks I have documented and the places I have gone to eat along the way
          </h2>
        </article>

        <article className='z-10 flex justify-between items-center w-full max-w-6xl 
          mx-auto my-2 px-12.5 sm:px-42 lg:px-56 lg:landscape:px-0 lg:portrait:px-0
          text-[#41533b] dark:text-neutral-300 text-[10px] sm:text-[12px] 
          font-mono font-bold tracking-[2px]'
        >
          <div className='uppercase'>// SECTOR: MAP OF WALKS</div>
          <div>STATUS: CLICK</div>
        </article>
        <article aria-label="Map" className="z-10 relative flex items-center justify-center text-center
          mx-auto h-full w-full max-w-6xl rounded-md overflow-hidden"
        >
          <Map className="h-100 sm:h-125" mapStyle={theme === "light" ? "standard-satellite" : "navigation-night-v1"} zoom={5}/>
          {/* standard standard-satellite streets-v12	outdoors-v12	light-v11
            	dark-v11	satellite-v9 satellite-streets-v12 navigation-day-v1 navigation-night-v1 */}
        </article>

        <article className="z-10 relative top-0 flex flex-col w-full max-w-6xl mx-auto mb-4">
          <div className="flex flex-row text-[#41533b] dark:text-neutral-300">
            <h2 className="text-3xl font-bold mx-2">Walks</h2>
            <LuTrees className="w-8 h-8 hover:text-cyan-400 hover:-translate-y-1"/>
            <PiPersonSimpleHikeBold className="w-8 h-8 hover:text-cyan-400 hover:-translate-y-1"/>
            <GiForkKnifeSpoon className="w-8 h-8 hover:text-cyan-400 hover:-translate-y-1"/>
            <h2 className="text-3xl font-bold ml-2">Database</h2>
          </div>
          <Link to="/walks/new"
            className="flex m-2 px-4 py-2 justify-center text-cyan-400 hover:text-cyan-300
             bg-cyan-600/10 dark:bg-cyan-400/20 hover:bg-cyan-500/20 border rounded-lg shadow-xl hover:shadow-md hover:translate-y-0.5 text-2xl font-semibold 
             w-fit cursor-pointer"
          >
            Add a new walk
          </Link>
        </article>

        <article className="z-10 mx-auto w-full max-w-6xl pb-10">
          {isPending && <p>Loading walks...</p>}
          {error && (
            <p className="text-red-700">{error.message}</p>
          )}

          <div className="grid grid-cols-1 gap-0 sm:grid-cols-2 lg:grid-cols-3">
            {displayedWalks.map((walk, index) => {
              const activeImage = activeImages[walk._id] ?? 0;

              return (
                <section key={walk._id} className="w-full p-5">
                  <div className="w-full text-right text-[#41533b] dark:text-neutral-300
                    text-[10px] sm:text-[12px] font-mono font-semibold tracking-[2px]"
                  >
                    <span className="uppercase">
                      // <span className="hidden md:inline-flex lg:portrait:hidden pr-1">SECTOR:</span>
                      PEAK DISTRICT-{String(index + 1).padStart(3, "0")}
                    </span>
                  </div>
                  {/* Military file header */}
                  <article className="relative rounded-lg border-2 dark:border border-[#41533b]/50 dark:border-neutral-300
                    bg-[#f4f1e8]/90 dark:bg-[#41533b] p-5 text-[#41533b] dark:text-neutral-300 shadow-md
                    backdrop-blur-md inset-shadow-[0_0_20px_rgba(65,83,59,0.85)]
                    dark:inset-shadow-[0_0_26px_rgba(205,215,190,0.65)]"
                  >
                    <span aria-hidden="true" className="pointer-events-none absolute 
                      -top-3 -left-3 sm:-left-3 lg:-left-3 h-10 w-10 border-l-3 
                      border-t-3 border-[#41533b] dark:border-neutral-300 drop-shadow-[0_0_6px_rgba(65,83,59,0.85)]"
                    />
                    <span aria-hidden="true" className="pointer-events-none absolute 
                      -bottom-3 -right-3 sm:-right-3 lg:-right-3 h-10 w-10 border-b-3 
                      border-r-3 border-[#41533b] dark:border-neutral-300 drop-shadow-[0_0_6px_rgba(65,83,59,0.85)]"
                    />
                    <div className="relative top-4 h-9 w-full -mt-6">
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 1000 36"
                        preserveAspectRatio="none"
                        className="absolute inset-0 h-full w-full"
                      >
                        <path
                          d="M1 1 H400 L440 32 H999 V11 Q999 1 975 2 H1 Z"
                          fill="#ded7c1"
                        />

                        <path
                          d="M1 1 H400 L440 32 H999"
                          fill="none"
                          stroke="#41533b"
                          strokeWidth="2"
                          vectorEffect="non-scaling-stroke"
                        />
                      </svg>

                      <div className="relative flex h-full items-center justify-end px-4 pb-1">
                        <span className="font-mono text-[10px] sm:text-xs font-bold
                          tracking-[2px] text-[#41533b]">
                          <span className="hidden sm:inline-block lg:landscape:hidden lg:portrait:hidden">FIELD</span> CACHE // {String(index + 1).padStart(3, "0")}
                        </span>
                      </div>

                    </div>
                    <div className="relative flex h-full justify-start -top-2.5 -left-1 text-xs 
                      font-mono font-bold tracking-[2px] text-[#41533b]"
                    >
                      <div className="ml-2">
                        <div className="inline-block sm:hidden">SPEC. OPS. \\</div>
                        <div className="hidden sm:inline-flex md:hidden lg:landscape:inline-flex lg:portrait:inline-flex">SPECIAL OPS.</div>
                        <div className="hidden md:inline-flex lg:landscape:hidden lg:portrait:hidden">SPECIAL OPERATIONS</div>
                        <div className="hidden lg:inline-flex">\\</div>
                      </div>
                    </div>
                    <h3 className="mb-3 flex text-2xl font-bold">
                      {walk.title}
                    </h3>

                    {walk.images?.length > 0 && (
                      
                      <div className="relative overflow-hidden bg-black/10">
                        <img
                          src={walk.images[activeImage]?.url || walk.images[0].url}
                          alt={`${walk.title} image ${activeImage + 1}`}
                          fetchPriority="high"
                          className="block aspect-video w-full object-cover"
                        />

                        {walk.images.length > 1 && (
                          <>
                            <button type="button" aria-label="Previous image" className="absolute left-3 top-1/2 
                              -translate-y-1/2 rounded-full bg-black/50 px-3 py-2 text-2xl text-white hover:bg-black/75 transition"
                              // onClick={() => setActiveImages(current => (current - 1 + walk.images.length) % walk.images.length)}
                              onClick={() => setActiveImages(current => ({
                                ...current,
                                [walk._id]: (activeImage - 1 + walk.images.length) % walk.images.length
                              }))}
                            >
                              &#8249;
                            </button>

                            {/* Next */}
                            <button type="button" aria-label="Next image" className="absolute right-3 top-1/2 
                              -translate-y-1/2 rounded-full bg-black/50 px-3 py-2 text-2xl text-white hover:bg-black/75 transition"
                              // onClick={() => setActiveImage(current => (current + 1) % walk.images.length)}
                              onClick={() => setActiveImages(current => ({
                                ...current,
                                [walk._id]: (activeImage + 1) % walk.images.length
                              }))}
                            >
                              &#8250;
                            </button>

                            {/* Image counter */}
                            <span className="absolute bottom-3 right-3 rounded-md bg-black/60 px-3 py-1 text-sm text-white">
                              {activeImage + 1} / {walk.images.length}
                            </span>
                          </>
                        )}
                      </div>
                    )}

                    <p className="mt-2 mb-4 leading-relaxed text-left">
                      {walk.description ? walk.description.substring(0, 110) + "..." : "No description provided."}
                    </p>

                    <p className="mb-5 pt-2 text-sm text-[#41533b]/70 border-t border-[#41533b]/20 dark:border-neutral-300/20 dark:text-neutral-300 text-left pl-2">
                      {walk?.location || "Location unavailable"}
                    </p>
                    <div className="mt-5 border-t border-[#41533b]/25 pt-4">
                      <Link to={`/walks/${walk._id}`} aria-label={`Open field report for ${walk.title}`}
                        className={`${linkClass}`}
                      >
                        <span>OPEN FIELD RECON</span>
                        <span className="text-xl transition-transform duration-200 group-hover:translate-x-1" >
                          →
                        </span>
                      </Link>
                    </div>
                  </article>
                </section>
            )})}

            {searchTerm && filteredWalks.length === 0 && (
              <p>No walks found matching "{searchTerm}".</p>
            )}
          </div>

          {!isPending && walks?.length === 0 && (
            <p className="text-center text-[#41533b]">
              No walks have been added yet.
            </p>
          )}
        </article>     
      </section>
    </>
  )
}

export default Walks;