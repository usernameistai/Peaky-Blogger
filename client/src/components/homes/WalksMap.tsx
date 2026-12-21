import { Link } from "react-router-dom";
import "mapbox-gl/dist/mapbox-gl.css";
import Map from "../Map";

import { FaTree } from "react-icons/fa6";
import { GiForkKnifeSpoon } from "react-icons/gi";
import { useThemeStore } from "../../store/themeStore";

const walksmap = "group inline-flex items-center w-fit gap-5 rounded-md border border-[#41533b]/70 bg-[#41533b]/90 dark:bg-[#1D281E]/90 px-4 py-3 text-sm font-bold tracking-[0.15em] text-white dark:text-neutral-300 shadow-[3px_3px_3px_#41533b] inset-shadow-[0_0_10px_rgba(255,255,255,0.2)] transition-all duration-200 hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none hover:bg-[#34432f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#41533b]";

const WalksMap = () => {
  const theme = useThemeStore(state => state.theme);

  return (
    <>
      <section className='relative flex flex-col bg-[url("/images/background.webp")] dark:bg-[url("/images/background-bleached.webp")]
        bg-no-repeat bg-left sm:bg-center lg:bg-right bg-cover text-center 
        w-full no-select z-0 lg:portrait:min-h-[calc(100dvh-5rem)]'
      >
        <div className="pointer-events-none absolute inset-0 dark:bg-[#41533b]/70 z-5" />
        <article aria-label="WalksMap" className="flex flex-col items-center justify-center
          text-[#41533b] dark:text-neutral-300 space-y-5 backdrop-blur-lg border border-white dark:border-neutral-300/20
          w-full max-w-6xl mx-auto px-8 pt-8 pb-4 z-10"
        >
          <h1 className="flex flex-col sm:flex-row text-3xl sm:text-5xl font-bold">
            <div className="flex flex-row gap-2 items-center">
              <FaTree className=""/>
              <GiForkKnifeSpoon className="-translate-x-2.5 " /> 
              <span>Map of my Walks</span>
            </div> 
          </h1>
          <h2 className="max-w-6xl font-medium tracking-wider">
            Here you can see all the walks I have ventured forth with, although only my documented travels..
          </h2>
        </article>

        <article className='flex justify-between items-center w-full max-w-6xl mx-auto my-2 px-2 sm:px-2 lg:px-56 lg:landscape:px-2 lg:portrait:px-2 text-[#41533b] dark:text-neutral-300 text-[10px] sm:text-[12px] font-mono font-bold tracking-[2px] z-10'>
          <div className='uppercase'>// SECTOR: MAP OF WALKS</div>
          <div>STATUS: CLICK</div>
        </article>
        <article aria-label="Map" className="relative flex items-center justify-center text-center
          mx-auto w-full max-w-6xl rounded-md z-10"
        >
          <Map className="h-125" zoom={5.5} mapStyle={theme === "light" ? "standard-satellite" : "dark-v11"} />
          {/* standard standard-satellite streets-v12	outdoors-v12	light-v11
            dark-v11	satellite-v9 satellite-streets-v12 navigation-day-v1 navigation-night-v1 */}
        </article>

        <article className="z-10">
          <div className="flex flex-col sm:flex-row justify-center items-center gap-3 my-12.5 sm:my-25 px-2">
            <Link to="/homehub" className={walksmap}>
              PeakyBlogger's Homehub
            </Link>
            <Link to="/walks" className={walksmap}>
              All Walks
            </Link>
            <Link to="/contact" className={walksmap}>
              Contact PeakyBlogger
            </Link>
          </div>
        </article>
      </section>
    </>
  );
};

export default WalksMap;