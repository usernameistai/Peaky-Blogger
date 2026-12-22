import { lazy, Suspense } from "react";
import { Link } from "react-router-dom";
import "mapbox-gl/dist/mapbox-gl.css";
const Map = lazy(() => import("../Map"))
import { useThemeStore } from "../../store/themeStore";

import { FaMailBulk, FaMapMarkedAlt, FaSkyatlas, FaTripadvisor } from "react-icons/fa";
import { FaMountain, FaSquareYoutube, FaTree, FaTreeCity } from "react-icons/fa6";
import { GiForkKnifeSpoon, GiHiking } from "react-icons/gi";
import { BookOpenText, CalendarsIcon, DropletIcon, Fish, LayoutDashboard, MailsIcon, MapPlusIcon, MonitorPlayIcon, MountainIcon, SunIcon, UtensilsIcon } from "@animateicons/react/lucide";
import { PiPersonSimpleHikeBold } from "react-icons/pi";
import { LuCookingPot, LuSandwich, LuSoup, LuTrees } from "react-icons/lu";
import { IoImagesOutline } from "react-icons/io5";

const linkStuff = "bg-white/70 dark:bg-[#41533b] p-8 space-y-2 w-full sm:flex-1 rounded-md border-px dark:border border-white/50 dark:border-neutral-300 inset-shadow-[0_0_16px_rgba(65,83,59,0.85)] dark:inset-shadow-[0_0_25px_rgba(205,215,190,0.65)] after:rounded-md shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl";
const sectorHidden = "hidden sm:inline-flex";
const favouriteCard = "flex flex-col bg-cover bg-no-repeat h-50 rounded-md w-full sm:w-[40%] lg:w-[50%] items-center justify-center relative overflow-hidden after:content-[''] after:absolute after:inset-0 after:bg-black/30 dark:after:bg-black/50 after:rounded-md shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl";
const favouriteLink = "group inline-flex items-center gap-5 rounded-md border border-[#41533b]/70 bg-[#41533b]/90 dark:bg-[#1D281E]/90 px-4 py-3 text-sm font-bold tracking-[0.15em] text-white dark:text-neutral-300 shadow-[3px_3px_3px_#41533b] inset-shadow-[0_0_10px_rgba(255,255,255,0.2)] transition-all duration-200 hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none hover:bg-[#34432f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#41533b]";
const iconClass = "hover:text-cyan-400 hover:-translate-y-1";
const sectionClass = "flex justify-between items-center my-2 w-full max-w-6xl mx-auto px-2 sm:px-30 md:px-2 lg:px-8 lg:landscape:px-2 lg:portrait:px-2 text-[#41533b] dark:text-neutral-300 text-[10px] sm:text-[12px] font-mono font-bold tracking-[2px] z-10";
const favouriteCardTitle = "flex justify-center text-center mx-auto text-3xl font-semibold";
const favouriteCardText = "flex text-center justify-center mx-auto text-lg";

const Homehub = () => {
  const theme = useThemeStore(state => state.theme);
  
  return (
    <>
      <section className='relative flex flex-col bg-[url("/images/background.webp")]
        bg-no-repeat bg-left sm:bg-center lg:bg-right bg-cover text-center 
        w-full no-select space-y-25 z-10'
      >

        <div className="pointer-events-none h-[101%] absolute inset-0 dark:bg-[#41533b]/70 z-5" />
        <article aria-label="Homehub" className="flex flex-col items-center justify-center
          text-[#41533b] dark:text-neutral-300 space-y-5 backdrop-blur-lg border border-white dark:border-neutral-300/20
          w-full max-w-6xl mx-auto mb-10 px-8 pt-8 pb-4 z-10"
        >
          <h1 className="flex flex-col sm:flex-row text-3xl sm:text-5xl font-bold">
            <div className="flex flex-row gap-2 items-center">
              <FaTree className=""/>
              <GiForkKnifeSpoon className="-translate-x-2.5 " /> 
              <span>Homehub</span>
            </div> 
          </h1>
          <h2 className="max-w-6xl font-medium tracking-wider">
            Peaky Blogger's guide to Food and Adventure (in the Peak District).
            Look no further than the <strong className="font-bold">Homehub</strong>, for all your walking and eating needs.
            (In the Peak District)
          </h2>
        </article>

        <article className={`${sectionClass} lg:landscape:px-8 lg:portrait:px-8`}>
          <div className='uppercase'>
            // <span className={sectorHidden}>SECTOR:</span> WALKS && PUBS
          </div>
          <div>
            <span className={sectorHidden}>STATUS:</span> ADVENTURE
          </div>
        </article>
        <article aria-label="Walks etc." className="z-10 relative flex flex-col items-center justify-center
          text-center mx-auto w-full space-y-5 max-w-3xl lg:max-w-6xl
          px-8 py-4 rounded-md bg-[url('/images/english_sillhouette.webp')]
          bg-cover bg-center h-50 lg:h-75 lg:w-full border border-white/50
          bg-[#f4f1e8]/90 shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl"
        >
          <span aria-hidden="true" className="pointer-events-none absolute 
            -top-5 -left-2 sm:-left-7 md:-left-5 lg:-left-5 h-10 w-10 border-l-3 
            border-t-3 border-[#41533b] dark:border-neutral-300 drop-shadow-[0_0_6px_rgba(65,83,59,0.85)]
            hidden sm:inline-flex"
          />
          <span aria-hidden="true" className="pointer-events-none absolute 
            -bottom-10 -right-2 sm:-right-5 lg:-right-5 h-10 w-10 border-b-3 
            border-r-3 border-[#41533b] dark:border-neutral-300 drop-shadow-[0_0_6px_rgba(65,83,59,0.85)]
            hidden sm:inline-flex"
          />
          <h2 className="text-[#41533b] dark:text-[#1D281E] text-2xl sm:text-4xl font-semibold tracking-wide"
          >
            Walks, Pubs and Restaurants in the Peak District I have visited
          </h2>
          <Link to="/walks" 
            className={favouriteLink}
          >
            Look here 
            <GiHiking className="w-5 h-5 shrink-0"/> 
          </Link>
        </article>

        <article className={`${sectionClass} lg:landscape:px-8 lg:portrait:px-8`}>
          <div className='uppercase'>
            // <span className={sectorHidden}>SECTOR:</span> FAVOURITES && GALLERY
          </div>
          <div>
            <span className={sectorHidden}>STATUS:</span> AWAIT INPUT
          </div>
        </article>
        <article aria-label="Favourite & Gallery" 
          className="z-10 relative flex flex-col sm:flex-row items-center text-center justify-center
            mx-auto gap-5 text-white dark:text-neutral-100 w-full max-w-6xl "
        >
          <span aria-hidden="true" className="pointer-events-none absolute 
            -top-5 -left-2 sm:left-15 md:left-16 lg:-left-5 h-10 w-10 border-l-3 
            border-t-3 border-[#41533b] dark:border-neutral-300 drop-shadow-[0_0_6px_rgba(65,83,59,0.85)]
            hidden sm:inline-flex"
          />
          <span aria-hidden="true" className="pointer-events-none absolute 
            -bottom-5 -right-2 sm:right-15 md:right-16 lg:-right-5 h-10 w-10 border-b-3 
            border-r-3 border-[#41533b] dark:border-neutral-300 drop-shadow-[0_0_6px_rgba(65,83,59,0.85)]
            hidden sm:inline-flex"
          />
          <div className={`bg-[url('/images/split_wood.webp')] ${favouriteCard}`}>
            <div className="relative z-10">
              <h2 className="text-3xl font-bold tracking-wide p-4">Favourite Areas of the Peak District</h2>
              <Link to="/walks-map" className={favouriteLink}>
                Map Info 
                <FaMapMarkedAlt className="w-5 h-5 shrink-0" /> 
              </Link>
            </div>
          </div>
          <div className={`bg-[url('/images/square_wood.webp')] ${favouriteCard}`}>
            <div className="relative z-10">
              <h2 className="text-3xl font-bold tracking-wide p-4">Photo Gallery</h2>
              <Link to="/gallery" className={favouriteLink}>
                See here 
                <IoImagesOutline className="w-5 h-5 shrink-0 font-bold" />
              </Link>
            </div>
          </div>
        </article>

        <article className={sectionClass}>
          <div className='uppercase'>
            // <span className={sectorHidden}>SECTOR:</span> MAP OF WALKS
          </div>
          <div>
            <span className={sectorHidden}>STATUS:</span> CLICK
          </div>
        </article>
        <article aria-label="Map" className="z-10 relative flex items-center justify-center text-center
        mx-auto h-full w-full max-w-6xl rounded-md"
        >
          <Suspense fallback={null}>
            <Map className="h-125" mapStyle={theme === "light" ? "standard-satellite" : "navigation-night-v1"} zoom={4.5}/>
          </Suspense>
        {/* standard standard-satellite streets-v12	outdoors-v12	light-v11
                dark-v11	satellite-v9 satellite-streets-v12 navigation-day-v1 navigation-night-v1 */}
        </article>

        <article className={`${sectionClass}`}>
          <div className='uppercase'>
            // <span className={sectorHidden}>SECTOR:</span> INTERESTING LINKS
          </div>
          <div>
            <span className={sectorHidden}>STATUS:</span> SEE MORE
          </div>
        </article>
        <article aria-label="Links" 
          className="z-10 flex flex-col mx-auto w-full lg:portrait:min-w-[80%] lg:landscape:min-w-[67%] max-w-6xl items-stretch justify-center
            text-[#41533b] dark:text-neutral-300 space-y-10"
        >
          <div className="flex flex-col sm:flex-row gap-10 w-auto sm:w-full items-stretch justify-center mx-auto">
            <div className={linkStuff}>
              <div className="relative top-2 h-8 w-full -mt-7">
                <svg
                  aria-hidden="true"
                  viewBox="-100 0 1100 36"
                  preserveAspectRatio="none"
                  className="absolute inset-y-0 -left-4 h-full w-[calc(100%+2rem)]"
                >
                  {/* Contrasting file section */}
                  <path
                    d="M-99 1 H400 L480 32 H999 V11 Q999 1 980 2 H1 Z"
                    fill="#ded7c1"
                  />

                  {/* File outline */}
                  <path
                    d="M-99 1 H400 L480 32 H999"
                    fill="none"
                    stroke="#41533b"
                    strokeWidth="2"
                    vectorEffect="non-scaling-stroke"
                  />
                </svg>

                <div className="relative flex h-full items-center justify-end pr-0 pb-1">
                  <span className="font-mono text-[10px] sm:text-xs font-bold
                    tracking-[2px] text-[#41533b]">
                    // ABOUT
                  </span>
                </div>
              </div>
              <div className="flex flex-row justify-center items-center text-center mx-auto py-2 gap-2">
                <DropletIcon size={28} className="mt-2"/>
                <FaTree className="w-8 h-8 mt-2"/>
                <PiPersonSimpleHikeBold className="w-8 h-8 mt-2"/>
                <UtensilsIcon size={28} className="mt-2"/>
                <SunIcon size={28} className="mt-2"/>
              </div>
              <div className={favouriteCardTitle}>
                About
              </div>
              <div className={favouriteCardText}>Brief self-synopsis and aims of this site</div>
              <Link to="/about" className="flex justify-center gap-2 hover:text-teal-400">
                <LayoutDashboard size={36}/>
                <BookOpenText size={36}/>
              </Link>
            </div>

            <div className={linkStuff}>
              <div className="relative top-2 h-8 w-full -mt-7">
                <svg
                  aria-hidden="true"
                  viewBox="-100 0 1100 36"
                  preserveAspectRatio="none"
                  className="absolute inset-y-0 -left-4 h-full w-[calc(100%+2rem)]"
                >
                  {/* Contrasting file section */}
                  <path
                    d="M-99 1 H400 L480 32 H999 V11 Q999 1 980 2 H1 Z"
                    fill="#ded7c1"
                  />

                  {/* File outline */}
                  <path
                    d="M-99 1 H400 L480 32 H999"
                    fill="none"
                    stroke="#41533b"
                    strokeWidth="2"
                    vectorEffect="non-scaling-stroke"
                  />
                </svg>

                <div className="relative flex h-full items-center justify-end pr-6 pb-1">
                  <span className="relative left-6 font-mono text-[10px] sm:text-xs font-bold
                    tracking-[2px] text-[#41533b]">
                    // PEAK DISTRICT
                  </span>
                </div>
              </div>
              <div className="flex flex-row justify-center items-center text-center mx-auto py-2 gap-2">
                <FaTree className="w-8 h-8 mt-2"/>
                <FaSkyatlas className="w-8 h-8 mt-2"/>
                <FaTreeCity className="w-8 h-8 mt-2"/>
              </div>
              <div className={favouriteCardTitle}>
                Peak District
              </div>
              <div className={favouriteCardText}>Some events in the Peak District calendar</div>
              <Link to="https://visitpeakdistrict.com/events" className="hover:text-teal-400" 
                target="_blank" rel="noopener noreferrer"
              >
                <CalendarsIcon size={36}/>
              </Link>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-10 w-auto sm:w-full items-stretch justify-center mx-auto">
            <div className={linkStuff}>
              <div className="relative top-2 h-8 w-full -mt-7">
                <svg
                  aria-hidden="true"
                  viewBox="-100 0 1100 36"
                  preserveAspectRatio="none"
                  className="absolute inset-y-0 -left-4 h-full w-[calc(100%+2rem)]"
                >
                  {/* Contrasting file section */}
                  <path
                    d="M-99 1 H400 L480 32 H999 V11 Q999 1 980 2 H1 Z"
                    fill="#ded7c1"
                  />

                  {/* File outline */}
                  <path
                    d="M-99 1 H400 L480 32 H999"
                    fill="none"
                    stroke="#41533b"
                    strokeWidth="2"
                    vectorEffect="non-scaling-stroke"
                  />
                </svg>

                <div className="relative flex h-full items-center justify-end pr-6 pb-1">
                  <span className="relative left-6 font-mono text-[10px] sm:text-xs font-bold
                    tracking-[2px] text-[#41533b]">
                    // VLOG
                  </span>
                </div>
              </div>
              <div className="flex flex-row justify-center items-center text-center mx-auto py-2">
                <FaSquareYoutube className="w-8 h-8 mt-2"/>
              </div>
              <div className={favouriteCardTitle}>
                VLog
              </div>
              <div className={favouriteCardText}>
                Some of my v-logs from my walks
              </div>
              <Link to="https://www.youtube.com/user/DavidBattye" className="hover:text-teal-400"
                target="_blank" rel="noopener noreferrer"
              >
                <MonitorPlayIcon size={36}/>
              </Link>
            </div>
            <div className={linkStuff}>
              <div className="relative top-2 h-8 w-full -mt-7">
                <svg
                  aria-hidden="true"
                  viewBox="-100 0 1100 36"
                  preserveAspectRatio="none"
                  className="absolute inset-y-0 -left-4 h-full w-[calc(100%+2rem)]"
                >
                  {/* Contrasting file section */}
                  <path
                    d="M-99 1 H400 L480 32 H999 V11 Q999 1 980 2 H1 Z"
                    fill="#ded7c1"
                  />

                  {/* File outline */}
                  <path
                    d="M-99 1 H400 L480 32 H999"
                    fill="none"
                    stroke="#41533b"
                    strokeWidth="2"
                    vectorEffect="non-scaling-stroke"
                  />
                </svg>

                <div className="relative flex h-full items-center justify-end pr-6 pb-1">
                  <span className="relative left-6 font-mono text-[10px] sm:text-xs font-bold
                    tracking-[2px] text-[#41533b]">
                    // CONTACT ME
                  </span>
                </div>
              </div>
              <div className="flex flex-row justify-center items-center text-center mx-auto py-2">
                <FaMailBulk className="w-8 h-8 mt-2"/>
              </div>
              <div className={favouriteCardTitle}>
                Contact Me
              </div>
              <div className={favouriteCardText}>Click here to send me a message / email</div>
              <Link to="/contact" className="hover:text-teal-400">
                <MailsIcon size={36}/>
              </Link>
            </div>
          </div>
        </article>

        <article className={sectionClass}>
          <div className='uppercase'>
            // <span className={sectorHidden}>SECTOR:</span> EATERIES
          </div>
          <div>
            <span className={sectorHidden}>STATUS:</span> TRIP ADVISOR
          </div>
        </article>
        <article aria-label="Trips" className="z-10 flex flex-col mx-auto rounded-lg bg-[#41533b]/50 dark:bg-[#1D281E]/80 backdrop-blur-sm
          w-full max-w-6xl border border-[#41533b]/50 dark:border-neutral-300 inset-shadow-[0_0_25px_rgba(65,83,59,0.85)] dark:inset-shadow-[0_0_25px_rgba(205,215,190,0.65)]
          after:rounded-md
          shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl"
        >
          <div className="flex flex-col sm:flex-row p-8">
            <div className="relative w-full sm:w-[50%] lg:landscape:w-[47%]">
              <img src="./images/studland_building.webp" 
                alt="Studland Building"
                className="rounded-lg bg-cover"
              />
              <div className="pointer-events-none absolute inset-0 rounded-md
                inset-shadow-[0_0_50px_rgba(20,28,17,0.9)]"
              />
            </div>
            <div className="flex w-full sm:w-[50%] justify-start">
              <div className="mt-4 sm:mt-0 px-0 sm:px-8 text-white dark:text-neutral-300 text-left text-2xl sm:text-5xl font-semibold tracking-wide leading-10 sm:leading-16">
                Top restaurants and places to eat in the Peak District
              </div>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row p-8">
            <div className="w-full sm:w-[50%]">
              <div className="flex flex-col text-white dark:text-neutral-300 text-left mb-4 text-xl sm:text-2xl lg:text-3xl font-semibold tracking-wide">
                <span>Some of these places I've visited.</span>
                <span>
                  Others I haven't, see here
                  <MapPlusIcon size={28} className="inline-block align-middle pl-2 text-[#41533b] dark:text-[#1D281E] hover:text-cyan-400"/>
                </span>
              </div>
              
            </div>
            <div aria-label="collection of icons" className="flex flex-col sm:w-[50%]">
              <div className="flex flex-row text-center mx-auto mb-4 text-[#41533b] dark:text-[#1D281E] gap-1 md:gap-2">
                <SunIcon size={32} className={iconClass}/>
                <MountainIcon size={32}className={iconClass}/>
                <PiPersonSimpleHikeBold className={`w-8 h-8 ${iconClass}`}/>
                <FaMountain className={`w-8 h-8 ${iconClass}`}/>
                <LuTrees className={`w-8 h-8 ${iconClass}`}/>
                <UtensilsIcon size={32}className={iconClass}/>
                <LuCookingPot className={`w-8 h-8 ${iconClass}`}/>
                <Fish size={32} className={iconClass}/>
                <LuSoup className={`w-8 h-8 ${iconClass}`}/>
                <LuSandwich className={`w-8 h-8 ${iconClass}`}/>
              </div>
              <div className="flex mx-auto">
                <Link to="https://www.tripadvisor.co.uk/Restaurants-g2360580-Peak_District_England.html" 
                  target="_blank" rel="noopener noreferrer" className={favouriteLink}
                >
                  <div className="flex justify-between gap-10">
                    More info. on Trip Advisor
                    <FaTripadvisor className="my-auto w-5 h-5 shrink-0"/>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </article>

        <article className={sectionClass}>
          <div className='uppercase'>
            // <span className={sectorHidden}>SECTOR:</span> PEAK DISTRICT MAP
          </div>
          <div>
            <span className={sectorHidden}>STATUS:</span> LAZY PUB DAYS
          </div>
        </article>
        <article id="Bottom" className="z-10 flex flex-col sm:flex-row gap-5 max-w-6xl mx-auto">
          <div className="flex flex-col mx-auto mb-10 rounded-lg bg-[#41533b]/70 dark:bg-[#1D281E]/80 backdrop-blur-sm
            w-full max-w-6xl border border-white/50 dark:border-neutral-300
            inset-shadow-[0_0_35px_rgba(255,255,255,0.85)] dark:inset-shadow-[0_0_25px_rgba(205,215,190,0.65)]
            shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl"
          >
            <div className="relative mt-8 ml-8 mr-8 mb-8 sm:mb-16 overflow-hidden rounded-md">
              <img src="./images/pdnpa-map.webp" alt="" className="rounded-md flex m-auto" />
              <div className="pointer-events-none absolute inset-0 rounded-md
                inset-shadow-[0_0_50px_rgba(20,28,17,0.9)]"
              />
            </div>
            <div className="flex flex-col text-left mx-8 sm:m-8">
              <div className="text-white dark:text-neutral-300 text-xl tracking-wide font-semibold mb-4 ">Peak District Map</div>
              <Link to="https://www.peakdistrict.gov.uk/visiting/planning-your-visit/maps/pdmap" 
                target="_blank" rel="noopener noreferrer" className={` mb-8 sm:mb-0 ${favouriteLink}`}
              >
                Peak Distict National Park
              </Link>
            </div>
          </div>
          <div className="flex flex-col mx-auto mb-10 rounded-lg bg-[#41533b]/70 dark:bg-[#1D281E]/80 backdrop-blur-sm
            w-full max-w-6xl border border-white/50 dark:border-neutral-300
            inset-shadow-[0_0_35px_rgba(255,255,255,0.85)] dark:inset-shadow-[0_0_25px_rgba(205,215,190,0.65)]
            shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl"
          >
            <div className="relative mt-8 ml-8 mr-8 mb-0 sm:mb-4 overflow-hidden rounded-md">
              <img src="./images/english_combine_harvester.webp" alt="" className="rounded-md flex m-auto" />
              <div className="pointer-events-none absolute inset-0 rounded-md
                inset-shadow-[0_0_50px_rgba(20,28,17,0.9)]"
              />
            </div>
            <div className="flex flex-col text-left m-8">
              <div className="text-white dark:text-neutral-300 text-xl tracking-wide font-semibold mb-4">Or just want a lazy pub day?</div>
              <Link to="https://great-british-pubs.co.uk/inspire/beer-garden/" 
                target="_blank" rel="noopener noreferrer" className={`${favouriteLink}`}
              >
                Lazy days this way
              </Link>
            </div>
          </div>
        </article>
      </section>
    </>
  );
};

export default Homehub;