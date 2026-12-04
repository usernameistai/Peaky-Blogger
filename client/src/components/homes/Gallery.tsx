import { FaImage, FaImages, FaTree } from "react-icons/fa6";
import { GiForkKnifeSpoon } from "react-icons/gi";
import { Link } from "react-router-dom";

const Gallery = () => {
  const cardStyles = "group overflow-hidden rounded-xl border border-white/50 bg-[#f4f1e8]/90 shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl";
  const imageStyles = "flex aspect-[4/3] w-full items-center justify-center bg-[#41533b]/10 text-[#41533b]/30";
  const walksmap = "group inline-flex items-center w-fit gap-5 rounded-md border border-[#41533b]/70 bg-[#41533b]/90 px-4 py-3 text-sm font-bold tracking-[0.15em] text-white shadow-[3px_3px_3px_#41533b] inset-shadow-[0_0_10px_rgba(255,255,255,0.2)] transition-all duration-200 hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none hover:bg-[#34432f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#41533b]";

  return (
    <>
      <section className='flex flex-col bg-[url("/images/background.webp")] 
        bg-no-repeat bg-left sm:bg-center lg:bg-right bg-cover text-center 
        w-full no-select space-y-25'
      >
        <section aria-label="Homehub" className="flex flex-col items-center justify-center
          text-[#41533b] space-y-5 backdrop-blur-lg border border-white
          w-full max-w-6xl mx-auto mb-0 px-8 pt-8 pb-4"
        >
          <h1 className="flex flex-col sm:flex-row text-3xl sm:text-5xl font-bold">
            <div className="flex flex-row gap-2 items-center">
              <FaTree className=""/>
              <GiForkKnifeSpoon className="-translate-x-2.5 " />
              <span>Peaky Blogger's Gallery</span>
              <FaImages className="ml-1" />
            </div> 
          </h1>
          <h2 className="mt-4 text-[#41533b]/80">
            Photos and images from{" "}
            <Link to="/homehub" className="font-bold underline decoration-[#41533b]/50
              underline-offset-4 hover:text-[#c6d8b3]"
            >
              The Peaky Blogger
            </Link>
          </h2>
        </section>
        
        <section className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
          <section aria-label="Photo gallery" className="grid grid-cols-1 gap-5 sm:grid-cols-2
            md:grid-cols-3 lg:grid-cols-4"
          >
            <article className={cardStyles}>
              <div className={imageStyles}>
                <FaImage size={48} />
              </div>
              <div className="p-4 text-center font-bold text-[#41533b]">
                Walk photograph
              </div>
            </article>

            <article className={cardStyles}>
              <div className={imageStyles}>
                <FaImage size={48} />
              </div>
              <div className="p-4 text-center font-bold text-[#41533b]">
                Countryside views
              </div>
            </article>

            <article className={cardStyles}>
              <div className={imageStyles}>
                <FaImage size={48} />
              </div>
              <div className="p-4 text-center font-bold text-[#41533b]">
                Places to explore
              </div>
            </article>

            <article className={cardStyles}>
              <div className={imageStyles}>
                <FaImage size={48} />
              </div>
              <div className="p-4 text-center font-bold text-[#41533b]">
                Peak District walks
              </div>
            </article>

            <article className={cardStyles}>
              <div className={imageStyles}>
                <FaImage size={48} />
              </div>
            </article>

            <article className={cardStyles}>
              <div className={imageStyles}>
                <FaImage size={48} />
              </div>
            </article>

            <article className={cardStyles}>
              <div className={imageStyles}>
                <FaImage size={48} />
              </div>
            </article>

            <article className={cardStyles}>
              <div className={imageStyles}>
                <FaImage size={48} />
              </div>
            </article>

          </section>
        </section>

        <section>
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
        </section>
      </section>
    </>
  );
};

export default Gallery;