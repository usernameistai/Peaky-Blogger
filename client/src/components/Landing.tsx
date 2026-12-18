import { Link } from "react-router-dom";
import Footer from "./layouts/Footer";
import Navbar from "./layouts/Navbar";
import { FaTree } from "react-icons/fa";
import { GiForkKnifeSpoon } from "react-icons/gi";

const Landing = () => {
  return (
    <>
      <Navbar />

      <div className='relative -top-1 bg-[url("/images/landing.webp")] dark:bg-[url("/images/landing-bleached.webp")]
        bg-no-repeat bg-left sm:bg-center lg:bg-right bg-cover text-center items-center 
        justify-center min-h-[88vh]'
      >
        <div className="relative flex flex-col sm:flex-row top-25 items-center
          justify-center text-7xl lg:text-9xl font-semibold my-auto gap-2
          text-[#41533b] dark:text-[#1D281E] text-shadow-md/40 text-shadow-white"
        >
          <div className="flex flex-row gap-0 ">
            <FaTree className=""/>
            <GiForkKnifeSpoon className="-translate-x-2.5 " /> 
          </div> 
          <Link to="/homehub"> Peaky Blogger </Link>
        </div>
        <div className="relative max-w-6xl text-center top-50 text-3xl sm:text-5xl font-semibold 
          tracking-wide font-mono text-white text-shadow-md/40 text-shadow-black dark:bg-[#1D281E]/60
          capitalize backdrop-blur-sm border-l border-t border-white rounded-md
          shadow-[5px_5px_2px_#41533b] mx-5 sm:mx-10 lg:mx-auto px-4 py-2 sm:px-8 sm:py-4"
        >
          Where to Walk & Eat in the Peak District
        </div>
        <div className="relative inline-block text-center justify-center mx-auto top-70 sm:top-80">
          <Link to="/homehub" 
            className="inline-block text-center bg-[#41533b]/50 text-xl sm:text-3xl px-4 py-2 text-white text-shadow-sm
             text-shadow-black/30 font-mono rounded-md backdrop-blur-lg shadow-[3px_3px_2px_#41533b] dark:bg-[#1D281E]/50
             hover:shadow-none hover:translate-y-0.5 transition-all duration-200"
          >
            This way...
          </Link>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Landing;