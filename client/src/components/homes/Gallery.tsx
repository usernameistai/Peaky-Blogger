import { useEffect, useMemo, useState } from "react";
import useWalks from "../../hooks/useWalks";
import type { GalleryImage } from "../../types/gallery";
import type { WalkImageProps } from "../../types/walk";
import { publicImages } from "../../utils/utils";

import { FaImages, FaTree } from "react-icons/fa6";
import { GiForkKnifeSpoon } from "react-icons/gi";
import { Link } from "react-router-dom";

const initialImageCount = 12;
const imagesPerLoad = 12;

// const cardStyles = "group overflow-hidden rounded-xl border border-white/50 dark:border-white/60 bg-[#f4f1e8]/90 dark:bg-[#18251B]/95 shadow-md dark:shadow-[0_4px_14px_rgba(0,0,0,0.45)] inset-shadow-[0_0_16px_rgba(65,83,59,0.22)] dark:inset-shadow-[0_0_16px_rgba(220,224,205,0.65)] transition duration-300 hover:-translate-y-1 hover:shadow-xl dark:hover:shadow-[0_8px_24px_rgba(0,0,0,0.55)]";
// const imageStyles = "relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden bg-[#41533b]/10 dark:bg-[#172219]/10";
// const cardText = "p-4 text-center font-bold text-[#41533b] dark:text-[#E1E7D9]";
const cardStyles = "group overflow-hidden rounded-xl border border-white/50 dark:border-white/60 bg-[#f4f1e8]/90 dark:bg-[#41533b]/90 shadow-md dark:shadow-[0_4px_14px_rgba(0,0,0,0.45)] inset-shadow-[0_0_16px_rgba(65,83,59,0.22)] dark:inset-shadow-[0_0_16px_rgba(220,224,205,0.65)] transition duration-300 hover:-translate-y-1 hover:shadow-xl dark:hover:shadow-[0_8px_24px_rgba(0,0,0,0.55)]";
const imageStyles = "relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden bg-[#41533b]/10 dark:bg-[#172219]/40";
const cardText = "p-4 text-center font-bold text-[#41533b] dark:text-neutral-200";

const walksmap = "group inline-flex items-center w-fit gap-5 rounded-md border border-[#41533b]/70 bg-[#41533b]/90 dark:bg-[#1D281E]/90 px-4 py-3 text-sm font-bold tracking-[0.15em] text-white shadow-[3px_3px_3px_#41533b] dark:shadow-[3px_3px_3px_#1D281E] inset-shadow-[0_0_10px_rgba(255,255,255,0.2)] transition-all duration-200 hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none hover:bg-[#34432f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#41533b] dark:focus-visible:outline-[#1D281E]";
const lightboxButtonStyles = "absolute top-1/2 -translate-y-1/2 rounded-full border border-white/30 bg-black/55 px-4 py-2 text-3xl leading-none text-white shadow-lg transition hover:bg-black/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

const makeThumbnailUrl = (image: WalkImageProps) =>
  image.thumbnail || image.url.replace("/upload/", "/upload/w_300/");

const makeFullImageUrl = (image: WalkImageProps) => // f_auto - auto choose approp. imae format, q_auto auto optim. image quality
  image.carousel || image.url.replace("/upload/", "/upload/f_auto,q_auto,w_800/");

const Gallery = () => {
  const { data: walks, isPending, isError } = useWalks();
  const [visibleCount, setVisibleCount] = useState(initialImageCount);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const cloudinaryImages = useMemo<GalleryImage[]>(() => {
    if (!walks) return [];

    return walks.flatMap((walk) =>
      (walk.images ?? []).map((image, imageIndex) => ({
        id: `cloudinary-${walk._id}-${image.filename || imageIndex}`,
        src: makeThumbnailUrl(image),
        fullSrc: makeFullImageUrl(image),
        alt: `${walk.title} photograph ${imageIndex + 1}`,
        caption: walk.title,
        source: "cloudinary" as const, // means must be literal string "cloudinary"
      }))
    );
  }, [walks]);

  const galleryImages = useMemo(
    () => [...cloudinaryImages, ...publicImages],
    [cloudinaryImages]
  );

  const visibleImages = galleryImages.slice(0, visibleCount);
  const activeImage = activeIndex === null ? null : galleryImages[activeIndex] ?? null;

  useEffect(() => {
    if (activeIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveIndex(null);
      } else if (event.key === "ArrowLeft" && galleryImages.length > 1) {
        setActiveIndex((current) =>
          current === null
            ? null
            : (current - 1 + galleryImages.length) % galleryImages.length
        );
      } else if (event.key === "ArrowRight" && galleryImages.length > 1) {
        setActiveIndex((current) =>
          current === null ? null : (current + 1) % galleryImages.length
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [activeIndex, galleryImages.length]);

  return (
    <>
      <section className='relative isolate flex w-full flex-col bg-[url("/images/background.webp")] dark:bg-[url("/images/background-bleached.webp")]
        bg-cover bg-no-repeat bg-left text-center sm:bg-center lg:bg-right space-y-25 z-0'
      >
        <div className="pointer-events-none absolute inset-0 dark:bg-[#41533b]/70 z-5" />
        <article aria-label="Gallery heading" className="mx-auto mb-0 flex w-full max-w-6xl 
          flex-col items-center justify-center border border-white dark:border-neutral-300/20 px-8 pt-8 pb-4 
          text-[#41533b] dark:text-neutral-300 backdrop-blur-lg space-y-5 z-10"
        >
          <h1 className="flex flex-col text-3xl font-bold sm:flex-row sm:text-5xl">
            <span className="flex flex-row items-center gap-2">
              <FaTree />
              <GiForkKnifeSpoon className="-translate-x-1.5 sm:-translate-x-2.5" />
              <span><span className="hidden sm:inline-flex">Peaky Blogger's</span> 
              <span className="inline-flex sm:hidden">PB's</span> Gallery</span>
              <FaImages className="ml-1" />
            </span>
          </h1>

          <h2 className="mt-2 sm:mt-4 text-lg text-[#41533b]/80 dark:text-neutral-300 tracking-wider">
            Photos and images from{" "}
            <Link to="/homehub"
              className="font-bold underline decoration-[#41533b]/50 dark:decoration-[#E1E7D9]/50 underline-offset-4 hover:text-[#c6d8b3]"
            >
              The Peaky Blogger
            </Link>
          </h2>
        </article>

        <article className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8 z-10">
          <article aria-label="Photo gallery"
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
          >
            {visibleImages.map((image, index) => (
              <article key={image.id} className={cardStyles}>
                <button type="button" aria-label={`Open photograph: ${image.alt}`}
                  onClick={() => setActiveIndex(index)}
                  className="block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#41533b]"
                >
                  <div className={imageStyles}>
                    <img src={image.src} alt={image.alt} loading={index < 4 ? "eager" : "lazy"}
                      decoding="async" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className={cardText}>{image.caption}</div>
                </button>
              </article>
            ))}
          </article>

          {isPending && (
            <p role="status" className="mt-6 text-center text-[#41533b] dark:text-[#1D281E]">
              Loading walk photographs...
            </p>
          )}
          {isError && (
            <p role="status" className="mt-6 text-center text-[#41533b] dark:text-[#1D281E]">
              Walk photographs are temporarily unavailable. Public gallery images are still shown.
            </p>
          )}

          <div className="mt-8 flex flex-col items-center gap-4">
            <p className="text-sm text-[#41533b]/80 dark:text-[#1D281E]/80" aria-live="polite">
              Showing {visibleImages.length} of {galleryImages.length} photographs
            </p>

            {visibleCount < galleryImages.length && (
              <button type="button" className={walksmap}
                onClick={() => setVisibleCount((current) => current + imagesPerLoad)}
              >
                Load more photographs
              </button>
            )}
          </div>
        </article>

        <article className="z-10">
          <div className="my-12.5 flex flex-col items-center justify-center gap-3 px-2 sm:my-25 sm:flex-row">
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

      {activeImage && activeIndex !== null && (
        <div onClick={() => setActiveIndex(null)}
          className="fixed inset-0 z-1000 flex items-center justify-center bg-black/90 p-3 backdrop-blur-sm sm:p-6"
        >
          <div role="dialog" aria-modal="true"
            aria-label={`Photograph ${activeIndex + 1} of ${galleryImages.length}`} 
            onClick={(event) => event.stopPropagation()}
            className="relative flex max-h-full w-full max-w-6xl flex-col overflow-hidden rounded-xl border border-white/50 bg-[#f4f1e8] text-[#41533b] shadow-2xl inset-shadow-[0_0_16px_rgba(65,83,59,0.22)]"
          >
            <div className="flex items-center justify-between gap-4 border-b border-[#41533b]/20 px-4 py-3">
              <p className="truncate font-semibold">{activeImage.caption}</p>
              <button aria-label="Close photograph viewer" type="button"
                onClick={() => setActiveIndex(null)}
                className="rounded-md px-3 py-1 text-3xl leading-none hover:bg-[#41533b]/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#41533b]"
              >
                &times;
              </button>
            </div>

            <div className="relative flex min-h-0 flex-1 items-center justify-center bg-black/95 p-2 sm:p-6">
              <img src={activeImage.fullSrc} alt={activeImage.alt}
                decoding="async" className="max-h-[72vh] max-w-full object-contain"
              />

              {galleryImages.length > 1 && (
                <>
                  <button type="button" aria-label="Previous photograph"
                    onClick={() =>
                      setActiveIndex((activeIndex - 1 + galleryImages.length) % galleryImages.length)
                    }
                    className={`${lightboxButtonStyles} left-2 sm:left-5`}
                  >
                    &#8249;
                  </button>
                  <button type="button" aria-label="Next photograph"
                    onClick={() =>
                      setActiveIndex((activeIndex + 1) % galleryImages.length)
                    }
                    className={`${lightboxButtonStyles} right-2 sm:right-5`}
                  >
                    &#8250;
                  </button>
                </>
              )}
            </div>

            <div className="flex items-center justify-center border-t border-[#41533b]/20 px-4 py-3 text-sm">
              {activeIndex + 1} / {galleryImages.length}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Gallery;