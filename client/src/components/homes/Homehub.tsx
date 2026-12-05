import { lazy, Suspense } from "react";
import { Link } from "react-router-dom";
import "mapbox-gl/dist/mapbox-gl.css";
const Map = lazy(() => import("../Map"))

import { FaMailBulk, FaMapMarkedAlt, FaSkyatlas, FaTripadvisor } from "react-icons/fa";
import { FaMountain, FaSquareYoutube, FaTree, FaTreeCity } from "react-icons/fa6";
import { GiForkKnifeSpoon, GiHiking } from "react-icons/gi";
import { BookOpenText, CalendarsIcon, DropletIcon, Fish, LayoutDashboard, MailsIcon, MapPlusIcon, MonitorPlayIcon, MountainIcon, SunIcon, UtensilsIcon } from "@animateicons/react/lucide";
import { PiPersonSimpleHikeBold } from "react-icons/pi";
import { LuCookingPot, LuSandwich, LuSoup, LuTrees } from "react-icons/lu";
import { IoImagesOutline } from "react-icons/io5";


const Homehub = () => {
  const linkStuff = "bg-white/70 p-8 space-y-2 w-fit rounded-md inset-shadow-[0_0_20px_rgba(65,83,59,0.85)]";

  return (
  <>
    <section className='flex flex-col bg-[url("/images/background.webp")] 
      bg-no-repeat bg-left sm:bg-center lg:bg-right bg-cover text-center 
      w-full no-select space-y-25'
    >
      <section aria-label="Homehub" className="flex flex-col items-center justify-center
       text-[#41533b] space-y-5 backdrop-blur-lg border border-white
       w-full max-w-6xl mx-auto mb-10 px-8 pt-8 pb-4"
      >
        <h1 className="flex flex-col sm:flex-row text-3xl sm:text-5xl font-bold">
          <div className="flex flex-row gap-2 items-center">
            <FaTree className=""/>
            <GiForkKnifeSpoon className="-translate-x-2.5 " /> 
            <span>Homehub</span>
          </div> 
        </h1>
        <h2 className="max-w-6xl font-medium">
          Peaky Blogger's guide to Food and Adventure (in the Peak District).
          Look no further than the <strong className="font-bold">Homehub</strong>, for all your walking and eating needs.
          (In the Peak District)
        </h2>
      </section>

      <section className='flex justify-between items-center my-2 mx-12.5 sm:mx-27 lg:mx-100 text-[#41533b] text-[10px] sm:text-[12px] font-mono font-bold tracking-[2px]'>
        <div className='uppercase'>
          // <span className="hidden sm:inline-flex">SECTOR:</span> WALKS && PUBS
        </div>
        <div>
          <span className="hidden sm:inline-flex">STATUS:</span> ADVENTURE
        </div>
      </section>
      <section aria-label="Walks etc." className="relative flex flex-col items-center justify-center
        text-center mx-auto space-y-5 border-t border-l border-white max-w-3xl lg:max-w-6xl
        px-8 py-4 rounded-md bg-[url('/images/english_sillhouette.webp')]
        bg-cover bg-center h-50 lg:h-75 lg:w-full "
      >
        <span aria-hidden="true" className="pointer-events-none absolute 
          -top-5 -left-1 sm:-left-7 lg:-left-5 h-10 w-10 border-l-3 
          border-t-3 border-[#41533b] drop-shadow-[0_0_6px_rgba(65,83,59,0.85)]"
        />
        <span aria-hidden="true" className="pointer-events-none absolute 
          -bottom-10 -right-1 sm:-right-5 lg:-right-5 h-10 w-10 border-b-3 
          border-r-3 border-[#41533b] drop-shadow-[0_0_6px_rgba(65,83,59,0.85)]"
        />
        <h2 className="text-[#41533b] text-2xl sm:text-4xl font-semibold tracking-wide"
        >
          Walks, Pubs and Restaurants in the Peak District I have visited
        </h2>
        <Link to="/walks" 
          className="group flex gap-5 items-center justify-between rounded-md border
          border-[#41533b]/70 bg-[#41533b]/90 px-4 py-3 text-sm font-bold 
            tracking-[0.15em] text-white shadow-[3px_3px_3px_#41533b] 
            inset-shadow-[0_0_10px_rgba(255,255,255,0.2)] transition-all duration-200
            hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none hover:bg-[#34432f]
            focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#41533b]"
        >
          Look here 
          <GiHiking className="w-5 h-5 shrink-0"/> 
        </Link>
      </section>

      <section className='flex justify-between items-center my-2 mx-12.5 sm:mx-27 lg:mx-100 text-[#41533b] text-[10px] sm:text-[12px] font-mono font-bold tracking-[2px]'>
        <div className='uppercase'>
          // <span className="hidden sm:inline-flex">SECTOR:</span> FAVOURITES && GALLERY
        </div>
        <div>
          <span className="hidden sm:inline-flex">STATUS:</span> AWAIT INPUT
        </div>
      </section>
      <section aria-label="Favourite & Gallery" 
        className="relative flex flex-col sm:flex-row items-center text-center justify-center
         mx-auto gap-5 text-white w-full max-w-6xl"
      >
        <span aria-hidden="true" className="pointer-events-none absolute 
          -top-5 left-0 sm:left-15 lg:-left-5 h-10 w-10 border-l-3 
          border-t-3 border-[#41533b] drop-shadow-[0_0_6px_rgba(65,83,59,0.85)]"
        />
        <span aria-hidden="true" className="pointer-events-none absolute 
          -bottom-5 right-0 sm:right-15 lg:-right-5 h-10 w-10 border-b-3 
          border-r-3 border-[#41533b] drop-shadow-[0_0_6px_rgba(65,83,59,0.85)]"
        />
        <div className="flex flex-col bg-[url('/images/split_wood.webp')] bg-cover bg-no-repeat
          h-50 rounded-md w-full sm:w-[40%] lg:w-[50%] items-center justify-center relative
           after:content-[''] after:absolute after:inset-0 after:bg-black/30"
        >
          <div className="relative z-10">
            <h2 className="text-3xl font-bold tracking-wide p-4">Favourite Areas of the Peak District</h2>
            <Link to="/walks-map" className="group inline-flex w-fit items-center gap-5 rounded-md border
            border-[#41533b]/70 bg-[#41533b]/90 px-4 py-3 text-sm font-bold 
              tracking-[0.15em] text-white shadow-[3px_3px_3px_#41533b] 
              inset-shadow-[0_0_10px_rgba(255,255,255,0.2)] transition-all duration-200
              hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none hover:bg-[#34432f]
              focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#41533b]"  
            >
              Map Info 
              <FaMapMarkedAlt className="w-5 h-5 shrink-0" /> 
            </Link>
          </div>
        </div>
        <div className="flex flex-col bg-[url('/images/square_wood.webp')] bg-cover bg-no-repeat
          h-50 rounded-md w-full sm:w-[40%] lg:w-[50%] items-center justify-center relative overflow-hidden
           after:content-[''] after:absolute after:inset-0 after:bg-black/30"
        >
          <div className="relative z-10">
            <h2 className="text-3xl font-bold tracking-wide p-4">Photo Gallery</h2>
            <Link to="/gallery" className="group inline-flex items-center w-fit gap-5 rounded-md border
            border-[#41533b]/70 bg-[#41533b]/90 px-4 py-3 text-sm font-bold 
              tracking-[0.15em] text-white shadow-[3px_3px_3px_#41533b] 
              inset-shadow-[0_0_10px_rgba(255,255,255,0.2)] transition-all duration-200
              hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none hover:bg-[#34432f]
              focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#41533b]"
            >
              See here 
              <IoImagesOutline className="w-5 h-5 shrink-0 font-bold" />
            </Link>
          </div>
        </div>
      </section>

      <section className='flex justify-between items-center my-2 mx-2 lg:mx-100 text-[#41533b] text-[10px] sm:text-[12px] font-mono font-bold tracking-[2px]'>
        <div className='uppercase'>
          // <span className="hidden sm:inline-flex">SECTOR:</span> MAP OF WALKS
        </div>
        <div>
          <span className="hidden sm:inline-flex">STATUS:</span> CLICK
        </div>
      </section>
      <section aria-label="Map" className="relative flex items-center justify-center text-center
       mx-auto h-full w-full max-w-6xl rounded-md"
      >
        <Suspense fallback={null}>
          <Map className="h-125" mapStyle="standard-satellite" zoom={4.5}/>
        </Suspense>
       {/* standard standard-satellite streets-v12	outdoors-v12	light-v11
            	dark-v11	satellite-v9 satellite-streets-v12 navigation-day-v1 navigation-night-v1 */}
      </section>

      <section className='relative top-0 sm:-top-15 flex justify-between items-center my-2 mx-2 lg:mx-125 text-[#41533b] text-[10px] sm:text-[12px] font-mono font-bold tracking-[2px]'>
        <div className='uppercase'>
          // <span className="hidden sm:inline-flex">SECTOR:</span> INTERESTING LINKS
        </div>
        <div>
          <span className="hidden sm:inline-flex">STATUS:</span> SEE MORE
        </div>
      </section>
      <section aria-label="Links" className="flex flex-col mx-auto w-full
        items-center justify-center text-[#41533b] space-y-5 sm:scale-115 md:scale-125"
      >
        <div className="flex flex-col sm:flex-row gap-5 w-auto sm:w-full items-center justify-center mx-auto">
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

              <div className="relative flex h-full items-center justify-end px-4 pb-1">
                <span className="font-mono text-[10px] sm:text-xs font-bold
                  tracking-[2px] text-[#41533b]">
                  // ABOUT
                </span>
              </div>
            </div>
            <div className="flex flex-row justify-center items-center text-center mx-auto py-2">
              <DropletIcon size={28} className="mt-2"/>
              <FaTree className="w-8 h-8 mt-2"/>
              <PiPersonSimpleHikeBold className="w-8 h-8 mt-2"/>
              <UtensilsIcon size={28} className="mt-2"/>
              <SunIcon size={28} className="mt-2"/>
            </div>
            <div className="flex justify-center text-center mx-auto text-2xl font-semibold">
              About
            </div>
            <div className="flex text-center justify-center mx-auto">Brief self-synopsis and aims of this site</div>
            <Link to="/about" className="hover:text-teal-400">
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

              <div className="relative flex h-full items-center justify-end px-4 pb-1">
                <span className="relative left-6 font-mono text-[10px] sm:text-xs font-bold
                  tracking-[2px] text-[#41533b]">
                  // PEAK DISTRICT
                </span>
              </div>
            </div>
            <div className="flex flex-row justify-center items-center text-center mx-auto py-2">
              <FaTree className="w-8 h-8 mt-2"/>
              <FaSkyatlas className="w-8 h-8 mt-2"/>
              <FaTreeCity className="w-8 h-8 mt-2"/>
            </div>
            <div className="flex justify-center text-center mx-auto text-2xl font-semibold">
              Peak District
            </div>
            <div className="flex text-center mx-auto">Some events in the Peak District calendar here</div>
            <Link to="https://visitpeakdistrict.com/events" className="hover:text-teal-400" 
              target="_blank" rel="noopener noreferrer"
            >
              <CalendarsIcon size={36}/>
            </Link>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row gap-5 w-auto sm:w-full items-center justify-center mx-auto">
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

              <div className="relative flex h-full items-center justify-end px-4 pb-1">
                <span className="relative left-6 font-mono text-[10px] sm:text-xs font-bold
                  tracking-[2px] text-[#41533b]">
                  // VLOG
                </span>
              </div>
            </div>
            <div className="flex flex-row justify-center items-center text-center mx-auto py-2">
              <FaSquareYoutube className="w-8 h-8 mt-2"/>
            </div>
            <div className="flex justify-center text-center mx-auto text-2xl font-semibold">
              VLog
            </div>
            <div className="flex text-center mx-auto justify-center">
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

              <div className="relative flex h-full items-center justify-end px-4 pb-1">
                <span className="relative left-6 font-mono text-[10px] sm:text-xs font-bold
                  tracking-[2px] text-[#41533b]">
                  // CONTACT ME
                </span>
              </div>
            </div>
            <div className="flex flex-row justify-center items-center text-center mx-auto py-2">
              <FaMailBulk className="w-8 h-8 mt-2"/>
            </div>
            <div className="flex justify-center text-center mx-auto text-2xl font-semibold">
              Contact Me
            </div>
            <div className="flex text-center mx-auto">Click here to send me a message via email / socials</div>
            <Link to="/contact" className="hover:text-teal-400">
              <MailsIcon size={36}/>
            </Link>
          </div>
        </div>
      </section>

      <section className='relative flex justify-between items-center my-2 mx-2 lg:mx-100 text-[#41533b] text-[10px] sm:text-[12px] font-mono font-bold tracking-[2px]'>
        <div className='uppercase'>
          // <span className="hidden sm:inline-flex">SECTOR:</span> EATERIES
        </div>
        <div>
          <span className="hidden sm:inline-flex">STATUS:</span> TRIP ADVISOR
        </div>
      </section>
      <section aria-label="Trips" className="flex flex-col mx-auto rounded-lg bg-[#41533b]/50 backdrop-blur-sm
        w-full max-w-6xl border border-white/50 inset-shadow-[0_0_25px_rgba(65,83,59,0.85)]"
      >
        <div className="flex flex-col sm:flex-row p-8">
          <div className="relative w-full sm:w-[50%] ">
            <img src="./images/studland_building.webp" 
              alt="Studland Building"
              className="rounded-lg "
            />
            <div className="pointer-events-none absolute inset-0 rounded-md
              inset-shadow-[0_0_50px_rgba(20,28,17,0.9)]"
            />
          </div>
          <div className="flex w-full sm:w-[50%] justify-start">
            <div className="mt-4 sm:mt-0 px-0 sm:px-8 text-white text-left text-2xl sm:text-5xl font-semibold tracking-wide leading-10 sm:leading-16">
              Top restaurants and places to eat in the Peak District
            </div>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row p-8">
          <div className="w-full sm:w-[50%]">
            <div className="flex flex-col text-left mb-4">
              <span className="text-white text-xl sm:text-2xl lg:text-3xl font-semibold tracking-wide">Some of these places I've visited.</span>
              <span className="text-white text-xl sm:text-2xl lg:text-3xl font-semibold tracking-wide">
                Others I haven't, see here
                <MapPlusIcon size={28} className="inline-block align-middle pl-2 text-[#41533b] hover:text-cyan-400"/>
              </span>
            </div>
            
          </div>
          <div className="flex flex-col sm:w-[50%]">
            <div className="flex flex-row text-center mx-auto mb-4 text-[#41533b] gap-1 md:gap-2">
              <SunIcon size={32} className="hover:text-cyan-400 hover:-translate-y-1"/>
              <MountainIcon size={32}className="hover:text-cyan-400 hover:-translate-y-1"/>
              <PiPersonSimpleHikeBold className="w-8 h-8 hover:text-cyan-400 hover:-translate-y-1"/>
              <FaMountain className="w-8 h-8 hover:text-cyan-400 hover:-translate-y-1"/>
              <LuTrees className="w-8 h-8 hover:text-cyan-400 hover:-translate-y-1"/>
              <UtensilsIcon size={32}className="hover:text-cyan-400 hover:-translate-y-1"/>
              <LuCookingPot className="w-8 h-8 hover:text-cyan-400 hover:-translate-y-1"/>
              <Fish size={32} className=" hover:text-cyan-400 hover:-translate-y-1"/>
              <LuSoup className="w-8 h-8 hover:text-cyan-400 hover:-translate-y-1"/>
              <LuSandwich className="w-8 h-8 hover:text-cyan-400 hover:-translate-y-1"/>
            </div>
            <div className="flex mx-auto">
              <Link to="https://www.tripadvisor.co.uk/Restaurants-g2360580-Peak_District_England.html" 
                target="_blank" rel="noopener noreferrer" className="w-fit items-center justify-between rounded-md border
                border-[#41533b]/70 bg-[#41533b]/90 px-5 py-3 font-bold 
                  tracking-[0.15em] text-white shadow-[3px_3px_3px_#41533b] 
                  inset-shadow-[0_0_10px_rgba(255,255,255,0.2)] transition-all duration-200
                  hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none hover:bg-[#34432f]
                  focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#41533b]"
              >
                <div className="flex justify-between gap-10">
                  More info. on Trip Advisor
                  <FaTripadvisor className="my-auto w-5 h-5 shrink-0"/>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className='relative flex justify-between items-center my-2 mx-2 lg:mx-100 text-[#41533b] text-[10px] sm:text-[12px] font-mono font-bold tracking-[2px]'>
        <div className='uppercase'>
          // <span className="hidden sm:inline-flex">SECTOR:</span> PEAK DISTRICT MAP
        </div>
        <div>
          <span className="hidden sm:inline-flex">STATUS:</span> LAZY PUB DAYS
        </div>
      </section>
      <section id="Bottom" className="flex flex-col sm:flex-row gap-5 max-w-6xl mx-auto">
        <div className="flex flex-col mx-auto mb-10 rounded-lg bg-[#41533b]/70 backdrop-blur-sm
          w-full max-w-6xl border border-white/50 inset-shadow-[0_0_35px_rgba(255,255,255,0.85)]"
        >
          <div className="relative mt-8 ml-8 mr-8 mb-8 sm:mb-16 overflow-hidden rounded-md">
            <img src="./images/pdnpa-map.webp" alt="" className="rounded-md flex m-auto" />
            <div className="pointer-events-none absolute inset-0 rounded-md
              inset-shadow-[0_0_50px_rgba(20,28,17,0.9)]"
            />
          </div>
          <div className="flex flex-col text-left mx-8 sm:m-8">
            <div className="text-white text-xl tracking-wide font-semibold mb-4 ">Peak District Map</div>
            <Link to="https://www.peakdistrict.gov.uk/visiting/planning-your-visit/maps/pdmap" 
              target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between rounded-md border
              border-[#41533b]/70 bg-[#41533b]/90 mb-8 sm:mb-0 px-4 py-3 text-sm font-bold 
                tracking-[0.15em] text-white shadow-[3px_3px_3px_#41533b] 
                inset-shadow-[0_0_10px_rgba(255,255,255,0.2)] transition-all duration-200
                hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none hover:bg-[#34432f]
                focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#41533b]"
            >
              Peak Distict National Park
            </Link>
          </div>
        </div>
        <div className="flex flex-col mx-auto mb-10 rounded-lg bg-[#41533b]/70 backdrop-blur-sm
          w-full max-w-6xl border border-white/50 inset-shadow-[0_0_35px_rgba(255,255,255,0.85)]"
        >
          <div className="relative mt-8 ml-8 mr-8 mb-0 sm:mb-4 overflow-hidden rounded-md">
            <img src="./images/english_combine_harvester.webp" alt="" className="rounded-md flex m-auto" />
            <div className="pointer-events-none absolute inset-0 rounded-md
              inset-shadow-[0_0_50px_rgba(20,28,17,0.9)]"
            />
          </div>
          <div className="flex flex-col text-left m-8">
            <div className="text-white text-xl tracking-wide font-semibold mb-4">Or just want a lazy pub day?</div>
            <Link to="https://great-british-pubs.co.uk/inspire/beer-garden/" 
              target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between rounded-md border
              border-[#41533b]/70 bg-[#41533b]/90 px-4 py-3 text-sm font-bold 
                tracking-[0.15em] text-white shadow-[3px_3px_3px_#41533b] 
                inset-shadow-[0_0_10px_rgba(255,255,255,0.2)] transition-all duration-200
                hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none hover:bg-[#34432f]
                focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#41533b]"
            >
              Lazy days this way
            </Link>
          </div>
        </div>
      </section>
    </section>
  </>
  );
};

export default Homehub;