import { FaTree } from "react-icons/fa6";
import { GiForkKnifeSpoon } from "react-icons/gi";

const bioContainer = "flex flex-col sm:flex-row sm:justify-between";
const dtContainer = "font-semibold text-white/65 dark:text-neutral-300/65";

const About = () => {
  return (
  <>
    <section className='relative flex flex-col bg-[url("/images/background.webp")] dark:bg-[url("/images/background-bleached.webp")]
      bg-no-repeat bg-left sm:bg-center lg:bg-right bg-cover text-center 
      w-full no-select space-y-25 z-0 lg:landscape:min-h-screen lg:portrait:min-h-[calc(100dvh-5rem)]'
    >

      <div className="pointer-events-none min-h-[103%] absolute inset-0 dark:bg-[#41533b]/70 z-5" />
      <section aria-label="Homehub" className="flex flex-col items-center justify-center
        text-[#41533b] dark:text-neutral-300 space-y-10 backdrop-blur-lg border border-white dark:border-neutral-300/20
        w-full max-w-6xl mx-auto -mb-5 px-8 pt-8 pb-4 z-5"
      >
        <h1 className="flex flex-col sm:flex-row text-3xl sm:text-5xl font-bold">
          <div className="flex flex-row gap-2 items-center">
            <FaTree className=""/>
            <GiForkKnifeSpoon className="-translate-x-2.5 " /> 
            <span>About</span>
          </div> 
        </h1>
        <h2 className="max-w-6xl font-medium tracking-wider">About my site, myself and my forthcoming adventures</h2>
      </section>
      
      <section className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:px-8 z-5">
        <section aria-label="About Peaky Blogger"
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-12"
        >
          <article className="relative overflow-hidden rounded-xl border border-white/70
            bg-[#f4f1e8]/90 p-7 sm:col-span-2 lg:col-span-7 text-[#41533b] dark:text-[#1D281E] shadow-lg
            inset-shadow-[0_0_25px_rgba(65,83,59,0.2)] 
            transition duration-300 hover:-translate-y-1 hover:shadow-xl"
          >
            <span className="text-xs font-bold uppercase tracking-[0.2em] opacity-70">
              01 / The idea
            </span>

            <h2 className="w-full my-4 text-2xl font-bold tracking-wide">Might have built it up a little too much here...</h2>

            <div className="max-w-4xl space-y-4 text-base text-left leading-relaxed">
              <p>
                This web app can show you on a map where the places are, but for
                the exact walking trails-there are loads of websites giving
                routes and (downloadable) maps.
              </p>
              <p>
                They are many years ahead of me in that respect. My first thought
                in setting this up was to give those weary travellers on foot a
                nice spot to have lunch with some good views.
              </p>
            </div>
          </article>

          {/* Photo feature */}
          <article className="relative overflow-hidden rounded-xl border border-white/50
            bg-[#41533b] dark:bg-[#1D281E]/90 p-6 text-white dark:text-neutral-300 
            sm:col-span-2 lg:col-span-5 shadow-lg
            inset-shadow-[0_0_35px_rgba(255,255,255,0.25)]
            transition duration-300 hover:-translate-y-1 hover:shadow-xl"
          >
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-white/70">
              02 / The person
            </span>

            <div className="my-5 flex min-h-64 items-center justify-center
              overflow-hidden rounded-lg border border-dashed border-white/40
              bg-white/5"
            >
              <span className="text-5xl font-bold tracking-widest text-white/15">
                PHOTO
              </span>
            </div>

            <h2 className="text-xl font-semibold tracking-wide">
              Picture of me in my glory (hahaa)
            </h2>
          </article>

          {/* Different reasons */}
          <article className="rounded-xl border border-white/70 bg-white/75
            p-7 text-[#41533b] dark:text-[#1D281E] backdrop-blur-sm sm:col-span-1 lg:col-span-5
            inset-shadow-[0_0_20px_rgba(65,83,59,0.15)] shadow-lg
            transition duration-300 hover:-translate-y-1 hover:shadow-xl"
          >
            <span className="text-xs font-bold uppercase tracking-[0.2em] opacity-60">
              03 / More to explore
            </span>

            <h2 className="my-4 text-xl font-bold tracking-wide">
              Different reasons, same countryside
            </h2>

            <p className="leading-relaxed">
              Since then I’ve thought that I could add a few more features
              because we have all got different reasons for going on a walk.
            </p>
          </article>

          {/* Food & Drink */}
          <article className="rounded-xl border border-white/50 bg-[#41533b]/85
            dark:bg-[#1D281E]/90 p-7 text-white dark:text-neutral-300
            sm:col-span-1 lg:col-span-7
            shadow-lg inset-shadow-[0_0_30px_rgba(255,255,255,0.2)]
            transition duration-300 hover:-translate-y-1 hover:shadow-xl"
          >
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-white/65 dark:text-neutral-300/65">
              04 / Food & drink
            </span>

            <h2 className="my-4 text-2xl font-bold tracking-wide">
              Good food and good views
            </h2>

            <p className="max-w-2xl leading-relaxed text-white/90 dark:text-neutral-300/90">
              This web site is aimed at giving you some idea of where the best
              places to eat are in the Peak District.
            </p>
          </article>

          {/* Walking */}
          <article className="rounded-xl border border-white/70 bg-[#f4f1e8]/90
            p-7 text-[#41533b] dark:text-[#1D281E] sm:col-span-2 lg:col-span-7
            shadow-lg inset-shadow-[0_0_20px_rgba(65,83,59,0.15)]
            transition duration-300 hover:-translate-y-1 hover:shadow-xl"
          >
            <span className="text-xs font-bold uppercase tracking-[0.2em] opacity-60">
              05 / The walks
            </span>

            <h2 className="my-4 text-2xl font-bold tracking-wide">
              Find somewhere worth exploring
            </h2>

            <p className="max-w-4xl text-left leading-relaxed">
              I’ll also give you an idea where some of the best walks are but
              I’m not going to give you a route map, just a location, some
              general directions, a bit of description and a few photos
              taken in all weathers.
            </p>
          </article>

          {/* Biography */}
          <article className="rounded-xl border border-white/40 bg-[#41533b]
            dark:bg-[#1D281E]/90 p-7 text-white dark:text-neutral-300
            sm:col-span-2 lg:col-span-5
            shadow-lg inset-shadow-[0_0_30px_rgba(255,255,255,0.2)]
            transition duration-300 hover:-translate-y-1 hover:shadow-xl"
          >
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-white/65 dark:text-neutral-300/65">
              06 / A few details
            </span>

            <h2 className="my-4 text-xl font-bold tracking-wide">
              The essentials
            </h2>

            <dl className="space-y-4">
              <div className={`border-b border-white/20 pb-3 ${bioContainer}`}>
                <dt className={dtContainer}>Born</dt>
                <dd>20th Century</dd>
              </div>

              <div className={`border-b border-white/20 pb-3 ${bioContainer}`}>
                <dt className={dtContainer}>Raised</dt>
                <dd>Yorkshire</dd>
              </div>

              <div className={`border-b border-white/20 pb-3 ${bioContainer}`}>
                <dt className={dtContainer}>Educated</dt>
                <dd>Holme Valley Grammar, UCL & OU</dd>
              </div>

              <div className={bioContainer}>
                <dt className={dtContainer}>Currently resides</dt>
                <dd>O'er the hills and far away</dd>
              </div>
            </dl>
          </article>

        </section>
      </section>
    </section>
  </>
  );
};

export default About;