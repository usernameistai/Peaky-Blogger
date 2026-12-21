import { CloudMoonIcon, CloudSunIcon, FacebookIcon, HotelIcon, InstagramIcon, LaptopIcon, MapPinnedIcon, TentIcon, TwitterIcon } from "@animateicons/react/lucide";
import { FaBed, FaDove, FaMountainCity, FaPersonHiking, FaTree, FaUtensils, FaYoutube } from "react-icons/fa6";
import { GiForkKnifeSpoon } from "react-icons/gi";
import { Link } from "react-router-dom";

const Contact = () => {
  const cardBase = "flex flex-col justify-center rounded-xl border border-white/50 p-7 shadow-lg backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl";
  const cardLight = "bg-[#f4f1e8]/90 text-[#41533b] dark:text-[#1D281E] inset-shadow-[0_0_25px_rgba(65,83,59,0.2)]";
  const cardDark = "bg-[#41533b]/85 dark:bg-[#1D281E]/90 text-white dark:text-neutral-300 inset-shadow-[0_0_30px_rgba(255,255,255,0.2)]";
  const iconRow = "flex flex-wrap items-center justify-center gap-5 text-2xl";
  const iconLink = "transition duration-200 hover:-translate-y-1 hover:text-[#a6bd8b]";
  
  return (
    <>
      <section className='relative flex flex-col bg-[url("/images/background.webp")] dark:bg-[url("/images/background-bleached.webp")]
        bg-no-repeat bg-left sm:bg-center lg:bg-right bg-cover text-center 
        w-full no-select space-y-25 z-0 lg:landscape:min-h-screen lg:portrait:min-h-[calc(100dvh-5rem)]'
      >
        <div className="pointer-events-none min-h-[103%] absolute inset-0 dark:bg-[#41533b]/70 z-5" />
        <article aria-label="Homehub" className="flex flex-col items-center justify-center
          text-[#41533b] dark:text-neutral-300 space-y-10 backdrop-blur-lg border border-white dark:border-neutral-300/20
          w-full max-w-6xl mx-auto -mb-10 px-8 pt-8 pb-4 z-10"
        >
          <h1 className="flex flex-col sm:flex-row text-3xl sm:text-5xl font-bold">
            <div className="flex flex-row gap-2 items-center">
              <FaTree className=""/>
              <GiForkKnifeSpoon className="-translate-x-2.5 " /> 
              <span className="hidden sm:inline-flex">Contact Peaky Blogger</span>
              <span className="inline-flex sm:hidden">Contact The P.B.</span>
            </div> 
          </h1>
          <h2 className="max-w-6xl font-medium tracking-wider">Any contact details you might like to have</h2>
        </article>
        
        <article className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:px-8 z-10">
          <article aria-label="Contact information"
            className="mt-2 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-12"
          >
            {/* Adeventuring Locations */}
            <article className={`${cardBase} ${cardLight} sm:col-span-2 lg:col-span-7`}>
              <div className={`${iconRow} pb-6`}>
                <CloudSunIcon size={32}/>
                <FaPersonHiking className="w-8 h-8"/>
                <FaTree className="w-8 h-8"/>
                <FaUtensils className="w-8 h-8"/>
                <CloudMoonIcon size={32}/>
              </div>

              <p className="text-center text-lg font-medium leading-relaxed">
                Can be found adventuring around the village of Repton,
                the Peak District, Derbyshire, Yorkshire and occasionally
                Aberdeenshire
              </p>

              <div className={`${iconRow} pt-6`}>
                <TentIcon size={32}/>
                <FaMountainCity className="w-8 h-8"/>
                <HotelIcon size={32}/>
                <FaBed className="w-8 h-8"/>
              </div>
            </article>

            {/* Email Me */}
            <article className={`${cardBase} ${cardDark} sm:col-span-2 lg:col-span-5
              inset-shadow-[0_0_25px_rgba(65,83,59,0.2)]`
            }>
              <Link to="/contactform" aria-label="Contact Peaky Blogger by email"
                className="mx-auto mb-2 text-4xl transition hover:-translate-y-1 hover:text-[#a6bd8b]"
              >
                {/* <FaLaptop /> */}
                <LaptopIcon size={42}/>
              </Link>

              <h2 className="mb-4 text-center text-2xl font-bold tracking-wide">
                <Link to="/contactform" className="hover:text-[#c6d8b3]">
                  Email Me
                </Link>
              </h2>

              <p className="text-center leading-relaxed text-white/90">
                Please click the above link to send me an email, issue a walking
                challenge or just play{" "}
                <a className="font-semibold underline decoration-white/50 underline-offset-4 hover:text-[#c6d8b3]"
                  href="https://boardgamegeek.com/boardgame/822/carcassonne"
                >
                  Carcassonne
                </a>
                , the board game or digitally on{" "}
                <a className="font-semibold underline decoration-white/50 underline-offset-4 hover:text-[#c6d8b3]"
                  href="https://play.google.com/store/apps/details?id=com.asmodeedigital.carcassonne&hl=en_GB"
                >
                  Android
                </a>{" "}
                or{" "}
                <a className="font-semibold underline decoration-white/50 underline-offset-4 hover:text-[#c6d8b3]"
                  href="https://apps.apple.com/us/app/carcassonne-tiles-tactics/id1199912736"
                >
                  Apple
                </a>
              </p>
            </article>

            {/* Carrier pigeon */}
            <article className={`${cardBase} ${cardLight} items-center text-center lg:col-span-4`}>
              <h2 className="mb-4 text-xl font-bold">
                Send a carrier pigeon
              </h2>

              <FaDove className="mb-4 text-4xl" />

              <p className="font-semibold italic opacity-70">
                (please don't)
              </p>
            </article>

            {/* Complaints */}
            <article className={`${cardBase} ${cardDark} text-center lg:col-span-5
              inset-shadow-[0_0_25px_rgba(65,83,59,0.2)]`
            }>
              <span className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-white/60">
                A friendly reminder
              </span>

              <p className="text-lg leading-relaxed">
                If you have any complaints about the website, please write them
                all down and then throw them away. This is a place for walking
                and food, there simply isn't time for complaints.
              </p>
            </article>

            {/* Walks map */}
            <article className={`${cardBase} ${cardLight} items-center justify-center lg:col-span-3`}>
              <Link
                to="/walks-map"
                aria-label="View the walks map"
                className="text-5xl transition hover:-translate-y-2 hover:text-[#789268]"
              >
                {/* <FaMapLocationDot /> */}
                <MapPinnedIcon size={50}/>
              </Link>

              <p className="mt-4 text-sm font-semibold tracking-wide">
                Find your way
              </p>
            </article>

            {/* Social media */}
            <article className={`${cardBase} ${cardDark} sm:col-span-2 lg:col-span-12
              inset-shadow-[0_0_30px_rgba(255,255,255,0.85)] border border-[#41533b]`
            }>
              <h2 className="mb-6 text-center text-xl font-bold tracking-wide">
                Find me elsewhere
              </h2>

              <div className="flex flex-wrap items-center justify-center gap-12.5 sm:gap-25 text-3xl">
                <a className={iconLink} href="https://www.facebook.com/john.d.battye"
                  aria-label="Facebook" target="_blank" rel="noreferrer"
                >
                  {/* <FaFacebookF /> */}
                  <FacebookIcon size={32}/>
                </a>

                <a className={iconLink} href="https://twitter.com/@jdbattye"
                  aria-label="Twitter" target="_blank" rel="noreferrer"
                >
                  <TwitterIcon size={32}/>
                </a>

                <a className={iconLink} href="https://www.instagram.com/jdbttye9/"
                  aria-label="Instagram" target="_blank" rel="noreferrer"
                >
                  <InstagramIcon size={32}/>
                </a>

                <a className={iconLink} href="https://www.youtube.com/user/DavidBattye"
                  aria-label="YouTube" target="_blank" rel="noreferrer"
                >
                  <FaYoutube className="w-10 h-10"/>
                </a>
              </div>
            </article>
          </article>
        </article>
      </section>
    </>
  );
};

export default Contact;