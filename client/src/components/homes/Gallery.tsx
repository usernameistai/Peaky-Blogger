import { useEffect, useMemo, useState } from "react";
import { FaImages, FaTree } from "react-icons/fa6";
import { GiForkKnifeSpoon } from "react-icons/gi";
import { Link } from "react-router-dom";

import useWalks from "../../hooks/useWalks";
import type { GalleryImage } from "../../types/gallery";
import type { WalkImageProps } from "../../types/walk";

const initialImageCount = 12;
const imagesPerLoad = 12;

// These are the photographs/static images selected from client/public/images.
// The PDNPA map is left out because it is an illustration rather than a photograph.
const publicImages: GalleryImage[] = [
  {
    id: "public-background",
    src: "/images/background.webp",
    fullSrc: "/images/background.webp",
    alt: "Countryside background photograph",
    caption: "Countryside",
    source: "public",
  },
  {
    id: "public-combine-harvester",
    src: "/images/english_combine_harvester.webp",
    fullSrc: "/images/english_combine_harvester.webp",
    alt: "Combine harvester in the English countryside",
    caption: "English countryside",
    source: "public",
  },
  {
    id: "public-silhouette",
    src: "/images/english_sillhouette.webp",
    fullSrc: "/images/english_sillhouette.webp",
    alt: "English countryside silhouette",
    caption: "Countryside views",
    source: "public",
  },
  {
    id: "public-landing",
    src: "/images/landing.webp",
    fullSrc: "/images/landing.webp",
    alt: "Peaky Blogger landing photograph",
    caption: "Peaky Blogger",
    source: "public",
  },
  {
    id: "public-split-wood",
    src: "/images/split_wood.webp",
    fullSrc: "/images/split_wood.webp",
    alt: "Split wood photograph",
    caption: "Woodland details",
    source: "public",
  },
  {
    id: "public-square-wood",
    src: "/images/square_wood.webp",
    fullSrc: "/images/square_wood.webp",
    alt: "Wood texture photograph",
    caption: "Woodland details",
    source: "public",
  },
  {
    id: "public-studland-building",
    src: "/images/studland_building.webp",
    fullSrc: "/images/studland_building.webp",
    alt: "Building at Studland",
    caption: "Studland",
    source: "public",
  },
];

const cardStyles =
  "group overflow-hidden rounded-xl border border-white/50 bg-[#f4f1e8]/90 shadow-md inset-shadow-[0_0_16px_rgba(65,83,59,0.22)] transition duration-300 hover:-translate-y-1 hover:shadow-xl";

const imageStyles =
  "relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden bg-[#41533b]/10";

const cardText = "p-4 text-center font-bold text-[#41533b]";

const walksmap =
  "group inline-flex items-center w-fit gap-5 rounded-md border border-[#41533b]/70 bg-[#41533b]/90 px-4 py-3 text-sm font-bold tracking-[0.15em] text-white shadow-[3px_3px_3px_#41533b] inset-shadow-[0_0_10px_rgba(255,255,255,0.2)] transition-all duration-200 hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none hover:bg-[#34432f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#41533b]";

const lightboxButtonStyles =
  "absolute top-1/2 -translate-y-1/2 rounded-full border border-white/30 bg-black/55 px-4 py-2 text-3xl leading-none text-white shadow-lg transition hover:bg-black/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

const makeThumbnailUrl = (image: WalkImageProps) =>
  image.thumbnail || image.url.replace("/upload/", "/upload/w_300/");

const makeFullImageUrl = (image: WalkImageProps) =>
  image.carousel ||
  image.url.replace("/upload/", "/upload/f_auto,q_auto,w_800/");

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
        source: "cloudinary" as const,
      }))
    );
  }, [walks]);

  const galleryImages = useMemo(
    () => [...publicImages, ...cloudinaryImages],
    [cloudinaryImages]
  );

  const visibleImages = galleryImages.slice(0, visibleCount);
  const activeImage =
    activeIndex === null ? null : galleryImages[activeIndex] ?? null;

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
      <section
        className='flex w-full flex-col bg-[url("/images/background.webp")] bg-cover bg-no-repeat bg-left text-center sm:bg-center lg:bg-right space-y-25'
      >
        <section aria-label="Gallery heading"
          className="mx-auto mb-0 flex w-full max-w-6xl flex-col items-center justify-center border border-white px-8 pt-8 pb-4 text-[#41533b] backdrop-blur-lg space-y-5"
        >
          <h1 className="flex flex-col text-3xl font-bold sm:flex-row sm:text-5xl">
            <span className="flex flex-row items-center gap-2">
              <FaTree />
              <GiForkKnifeSpoon className="-translate-x-1.5 sm:-translate-x-2.5" />
              <span><span className="hidden sm:inline-flex">Peaky Blogger's</span> <span className="inline-flex sm:hidden">PB's</span> Gallery</span>
              <FaImages className="ml-1" />
            </span>
          </h1>

          <h2 className="mt-2 sm:mt-4 text-[#41533b]/80">
            Photos and images from{" "}
            <Link to="/homehub"
              className="font-bold underline decoration-[#41533b]/50 underline-offset-4 hover:text-[#c6d8b3]"
            >
              The Peaky Blogger
            </Link>
          </h2>
        </section>

        <section className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
          <section aria-label="Photo gallery"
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
          </section>

          {isPending && (
            <p role="status" className="mt-6 text-center text-[#41533b]">
              Loading walk photographs...
            </p>
          )}

          {isError && (
            <p role="status" className="mt-6 text-center text-[#41533b]">
              Walk photographs are temporarily unavailable. Public gallery images are still shown.
            </p>
          )}

          <div className="mt-8 flex flex-col items-center gap-4">
            <p className="text-sm text-[#41533b]/80" aria-live="polite">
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
        </section>

        <section>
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
        </section>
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