import { lazy, Suspense, useState, type SubmitEvent, } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import useUser from "../../hooks/useUser";
import useWalk from "../../hooks/useWalk";
import "mapbox-gl/dist/mapbox-gl.css";
const MapOfWalk = lazy(() => import("../MapOfWalk"));
import Rating from "./Rating";
import { useThemeStore } from "../../store/themeStore";

import { FaTree } from "react-icons/fa6";
import { GiForkKnifeSpoon } from "react-icons/gi";
import { CoffeeIcon, MinusIcon, Trash2Icon, UtensilsIcon } from "@animateicons/react/lucide";
import { PiPicnicTableDuotone } from "react-icons/pi";

const Walk = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: user } = useUser();
  const { data: walk, isPending, error } = useWalk(id);
  const queryClient = useQueryClient();
  const [activeImage, setActiveImage] = useState(0);
  const [deleteError, setDeleteError] = useState("");
  const [reviewError, setReviewError] = useState("");
  const theme = useThemeStore(state => state.theme);

  const isAuthor = 
    user?._id && 
    walk?.author?._id && 
    user._id === walk?.author._id;

  const handleDeleteWalk = async (e: SubmitEvent<HTMLFormElement >) => {
    if (!window.confirm("Are you sure you want to delete this walk?")) return;
    e.preventDefault();
    setDeleteError("");

    try {
      const res = await fetch(`/api/walks/${id}`, {
        method: "DELETE",
        credentials: "include"
      });

      const data = await res.json();

      if (!res.ok) {
        setDeleteError(data.message || "Unable to delete the walk");
        return;
      }

      console.log("Deleted walk");
      navigate(data.redirect || "/walks");
    } catch (err) {
      console.error("Delete walk error:", err);
      setDeleteError("Unable to delete the walk");
    }
  };

  const handleSubmitReview = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = e.currentTarget;
    setReviewError("");

    const body = new FormData(form);

    try {
      const res = await fetch(`/api/walks/${id}/reviews`, {
        method: "POST",
        credentials: "include",
        body
      });
      const data = await res.json();
      console.log("Response status:", res.status);
      console.log("Response data:", data);      

      if (!res.ok) {
        setReviewError(data.message || "Unable to create a review");
        return;
      }

      // console.log("Invalidating query:", ["walk", id]);

      const result = await queryClient.invalidateQueries({
        queryKey: ["walk", id],
      });
      
      console.log("Invalidation complete:", result);

      form.reset();
    } catch (err) {
      console.error("Create review error:", err);
      setReviewError("Unable to create the review");
    }
  };

  const handleDeleteReview = async (reviewId: string) => {
    if (!window.confirm("Are you sure you want to delete this review?")) return;
    setReviewError("");

    // console.log("Walk ID:", id);
    // console.log("Review ID:", reviewId);

    try {
      const res = await fetch(`/api/walks/${id}/reviews/${reviewId}`, {
        method: "DELETE",
        credentials: "include"
      });

      const data = await res.json();

      if (!res.ok) {
        setReviewError(data.message || "Unable to delete the review");
        return;
      }

      // console.log("Deleted review");

      await queryClient.invalidateQueries({
        queryKey: ["walk", id],
      });
    } catch (err) {
      console.error("Delete review error:", err);
      setReviewError("Unable to delete the review");
    }
  };

  if (isPending) return <p>Loading walk...</p>;
  if (error) return <p>{error.message}</p>;
  if (deleteError) return <p>{deleteError}</p>;
  if (!walk) return <p>Walk not found.</p>;

  const buttonStyles = "group w-full sm:w-fit text-center rounded-md border-1.5 border-[#41533b]/70 bg-[#41533b]/90 dark:bg-[#1D281E]/90 px-4 py-3 text-sm font-bold tracking-[0.15em] text-white dark:text-neutral-300 shadow-[3px_3px_3px_#41533b] inset-shadow-[0_0_10px_rgba(255,255,255,0.2)] transition-all duration-200 hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none hover:bg-[#34432f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#41533b]";
  const buttonStylesTwo = "tracking-wide w-full text-[14px] sm:text-sm";
  const summaryClass = "group relative pb-1 flex list-none items-center font-semibold tracking-wide hover:text-[#41533b] dark:text-[#1D281E] dark:hover:text-[#1D281E] transition-all duration-200 ease-in-out [&::-webkit-details-marker]:hidden";

  return (
    <>
      <section className='relative flex flex-col bg-[url("/images/background.webp")]
        dark:bg-[url("/images/background-bleached.webp")] min-h-screen 
        bg-no-repeat bg-left sm:bg-center lg:bg-right bg-cover text-center 
        w-full no-select space-y-10 z-0'
      >

        <div className="pointer-events-none absolute inset-0 dark:bg-[#41533b]/70 z-5" />
        {/* Walk heading */}
        <section aria-label="Walk details"
          className="z-10 flex flex-col items-center justify-center
            text-[#41533b] dark:text-neutral-300 space-y-5 backdrop-blur-lg border border-white dark:border-neutral-300/20
            w-full max-w-6xl mx-auto mb-4 px-8 pt-8 pb-4"
        >
          <h1 className="flex flex-col sm:flex-row text-3xl sm:text-5xl font-bold">
            <div className="flex flex-row gap-2 items-center">
              <FaTree />
              <GiForkKnifeSpoon className="-translate-x-2.5" />
              <span>{walk.title}</span>
            </div>
          </h1>

          <h2 className="max-w-6xl text-lg font-semibold tracking-widest">
            {walk.location}
          </h2>
        </section>

        {/* Walk Card */}
        <section className="z-10 grid grid-cols-1 md:grid-cols-12 gap-6 mb-8 max-w-6xl mx-auto h-fit">
          <article className="self-start md:col-span-7 bg-[#f4f1e8]/90 dark:bg-[#41533b]
           text-[#41533b] dark:text-neutral-300 shadow-lg relative rounded-lg border-2 border-[#41533b]/50 dark:border dark:border-neutral-300/50
             p-5 backdrop-blur-md inset-shadow-[0_0_20px_rgba(65,83,59,0.85)] 
             dark:inset-shadow-[0_0_26px_rgba(205,215,190,0.65)]"
          >
            {/* Corner Decoration */}
            <span aria-hidden="true" className="pointer-events-none absolute 
              -top-3 -left-3 sm:-left-3 lg:-left-3 h-10 w-10 border-l-3 
              border-t-3 border-[#41533b] dark:border-neutral-300 drop-shadow-[0_0_6px_rgba(65,83,59,0.85)]
              hidden sm:inline-flex"
            />
            <span aria-hidden="true" className="pointer-events-none absolute 
              -bottom-3 -right-3 sm:-right-3 lg:-right-3 h-10 w-10 border-b-3 
              border-r-3 border-[#41533b] dark:border-neutral-300 drop-shadow-[0_0_6px_rgba(65,83,59,0.85)]
              hidden sm:inline-flex"
            />

            {/* SVG */}
            <div className="relative top-4 h-9 w-full -mt-6">
              <svg
                aria-hidden="true"
                viewBox="0 0 1000 36"
                preserveAspectRatio="none"
                className="absolute inset-0 h-full w-full"
              >
                {/* Contrasting file section */}
                <path
                  d="M1 1 H400 L440 32 H999 V11 Q999 1 975 2 H1 Z"
                  fill="#ded7c1"
                />

                {/* File outline */}
                <path
                  d="M1 1 H400 L440 32 H999"
                  fill="none"
                  stroke="#41533b"
                  strokeWidth="2"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>

              <div className="relative flex h-full items-center justify-end px-4 pb-1">
                <span className="font-mono text-[10px] sm:text-base font-bold
                  tracking-[2px] text-[#41533b]"
                >
                  {walk.title.slice(0, 22)}
                </span>
              </div>
            </div>
            <div className="relative flex justify-start -top-3 -left-2 text-xs 
              font-mono font-bold tracking-[2px] text-[#41533b] dark:text-neutral-300"
            >
              <div className="ml-2">
                <div className="inline-block sm:hidden">PB. OPS. \\</div>
                <div className="hidden lg:inline-block">PB. OPS.</div>
                <div className="hidden sm:inline-block lg:hidden">PEAKYBLOGGER OPS \\</div>
              </div>
            </div>

            {/* Images */}
            {walk.images?.length > 0 && (
              <div className="relative overflow-hidden bg-black/10 mt-3">
                <img
                  src={walk.images[activeImage]?.url || walk.images[0].url}
                  alt={`${walk.title} image ${activeImage + 1}`}
                  fetchPriority="high"
                  className="block aspect-video w-full object-cover"
                />

                {walk.images.length > 1 && (
                  <>
                    <button type="button" aria-label="Previous image"
                      onClick={() => setActiveImage(current => (current - 1 + walk.images.length) % walk.images.length)}
                      className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full
                      bg-black/50 px-3 py-2 text-2xl text-white hover:bg-black/75 transition"
                    >
                      &#8249;
                    </button>

                    {/* Next */}
                    <button type="button" aria-label="Next image"
                      onClick={() => setActiveImage(current => (current + 1) % walk.images.length)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full
                      bg-black/50 px-3 py-2 text-2xl text-white hover:bg-black/75 transition"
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

            {/* Card body */}
            <div className="space-y-2 px-1 py-5 sm:p-7">
              <p className="text-left leading-relaxed whitespace-pre-line">
                {walk.description}
              </p>
            </div>
            
            {/* Walk information */}
            <ul className="divide-y divide-[#41533b]/15 dark:divide-[#1D281E]/15 border-t border-[#41533b]/15">
              {/* Walk Location */}
              <li className="px-5 py-3 text-sm text-[#41533b]/70 dark:text-neutral-300 font-semibold tracking-[1.27px]">
                {walk.location}
              </li>

              {/* Pub / Restaurant / Cafe / Picnic Spot */}
              {(walk.pubrest?.title || walk.cafe?.title || walk.picnicspot?.trim()) && (
                <li className="space-y-4 my-2 bg-white/70 px-4 py-4 rounded-lg dark:text-[#1D281E] divide-y divide-[#41533b]/15
                  dark:divide-[#1D281E]/15 border-x border-y-2 border-[#41533b]/20 "
                >
                  {/* Pub / Restaurant */}
                  {walk.pubrest?.title && (
                    <details className="group/details text-left space-y-2 cursor-pointer">
                      <summary className={`${summaryClass}`}>
                        <span className="font-semibold mr-1">{walk.pubrest.title}</span>
                        <span className="flex items-center text-lg font-bold leading-none">
                          <span className="group-open/details:hidden"><UtensilsIcon size={20}/> </span>
                          <span className="hidden group-open/details:inline"><MinusIcon size={20}/> </span>
                        </span>
                      </summary>

                      {walk.pubrest.foodItems?.map((item, index) => (
                        <div key={index} className="flex justify-between gap-4 mx-5 mb-2">
                          <span>{item.description}</span>
                          <span className="font-semibold whitespace-nowrap">
                            £{Number(item.price).toFixed(2)}
                          </span>
                        </div>
                      ))}
                    </details>
                  )}

                  {/* Cafe */}
                  {walk.cafe?.title && (
                    <details className="group/details text-left space-y-2 cursor-pointer">
                      <summary className={`${summaryClass}`}>
                        <span className="font-semibold mr-1">{walk.cafe.title}</span>
                        <span className="flex items-center text-lg font-bold leading-none">
                          <span className="group-open/details:hidden"><CoffeeIcon size={20}/> </span>
                          <span className="hidden group-open/details:inline"><MinusIcon size={20}/> </span>
                        </span>
                      </summary>

                      {walk.cafe.foodItems?.map((item, index) => (
                        <div key={index} className="flex justify-between gap-4 mx-5 mb-2">
                          <span>{item.description}</span>
                          <span className="font-semibold whitespace-nowrap">
                            £{Number(item.price).toFixed(2)}
                          </span>
                        </div>
                      ))}
                    </details>
                  )}

                  {/* Picnic Spot */}
                  {walk.picnicspot?.trim() && (
                    <details className="group/details text-left cursor-pointer">
                      <summary className={`${summaryClass}`}>
                        <span className="mr-1">Picnic Spot</span>
                        <span className="flex items-center text-lg font-bold leading-none">
                          <span className="group-open/details:hidden"><PiPicnicTableDuotone size={20} className="transition-transform duration-300 ease-in-out hover:-translate-y-0.5 hover:scale-110 hover:-rotate-6"/> </span>
                          <span className="hidden group-open/details:inline"><MinusIcon size={20}/> </span>
                        </span>
                      </summary>
                      <p className="whitespace-pre-line mx-5">{walk.picnicspot}</p>
                    </details>
                  )}
                </li>
              )}

              {/* Travelling Cost */}
              <li className="flex justify-between text-sm px-5 py-3">
                <span className="">Money spent parking</span>
                <span className="font-semibold">£{Number(walk.price).toFixed(2)}</span>
              </li>
              {/* Author / Owner */}
              <li className="flex justify-center px-5 py-3 text-sm gap-x-1">
                <span>Created by</span> 
                <span className="font-semibold">{walk.author?.username}</span>
              </li>
            </ul>

            {/* Author controls */}
            {isAuthor && (
              <div className="flex flex-row justify-between gap-4 mt-5 border-t-2 
              border-l border-r border-[#41533b]/20 p-5 bg-white/70 rounded-lg mb-2"
              >
                <Link to={`/walks/${walk._id}/edit`} className={`${buttonStyles} w-fit hover:bg-yellow-400`}
                >
                  Edit <span className="hidden sm:inline">Walk</span>
                </Link>

                <form onSubmit={handleDeleteWalk} method="DELETE">
                  <button type="submit" className={`${buttonStyles} w-fit hover:bg-red-400`}
                  >
                    Delete <span className="hidden sm:inline">Walk</span>
                  </button>
                </form>

              </div>
            )}
            
            {/* Navigation */}
            <div className="flex flex-row justify-between gap-4 pt-5 border-b-2 border-r border-l border-[#41533b]/20
              bg-white/70 py-4 px-2 rounded-lg"
            >
              <Link to="/walks" className={`${buttonStyles} ${buttonStylesTwo}`}>
                <span className="hidden sm:inline-flex">All</span> Walks
              </Link>

              <Link to="/homehub" className={`${buttonStyles} ${buttonStylesTwo}`}>
                <span className="hidden sm:inline-flex">PB</span> HomeHub
              </Link>

              <Link to="/walks-map" className={`${buttonStyles} ${buttonStylesTwo}`}>
                <span className="hidden sm:inline-flex">PB Walks</span> Map
              </Link>

            </div>
          </article>

          {/* Map and reviews */}
          <aside className="flex flex-col gap-6 md:col-span-5 rounded-xl">
            {/* Map */}
            <div className="relative h-75 sm:h-87.5 lg:h-100 w-full rounded-xl shadow-lg ">
              <Suspense fallback={null}>
                <MapOfWalk className="h-full" mapStyle={theme === "light" ? "standard" : "satellite-streets-v12"} />
                {/* standard standard-satellite streets-v12	outdoors-v12	light-v11
                    dark-v11	satellite-v9 satellite-streets-v12 navigation-day-v1 navigation-night-v1 */}
              </Suspense>
            </div>

            {/* Review section */}
            {user && (
              <section className="rounded-xl border border-white/50 bg-[#f4f1e8]/90 p-3
               text-[#41533b] dark:text-[#1D281E] shadow-md">
                {/* Review form will be connected to the reviews API */}
                <details className="rounded-xl border border-white/50 bg-[#41533b]/20 dark:bg-[#1D281E]/20 p-5">
                  <summary className="leading-relaxed tracking-wide font-semibold text-base cursor-pointer">
                    Review & Talk about the Food & Walk
                  </summary>
                  <form onSubmit={handleSubmitReview} action="POST" className="space-y-2">
                    <Rating />
                    <textarea name="review[body]" id="body" cols={35} rows={3} required
                      className="bg-white/50 font-semibold font-mono"
                      />
                    {/* </textarea> */}
                    <button type="submit" className={`${buttonStyles} mt-2 text-[12px]`}>
                      Talk and Review
                    </button>
                    {reviewError && (
                      <p className="text-red-600">{reviewError}</p>
                    )}
                  </form>
                </details>
              </section>
            )}

            {/* Reviews display */}
            <section className="space-y-4 shadow-md">
              {walk.reviews?.slice(0, 10).reverse().map((review) => (
                <article key={review._id} className="rounded-xl border border-white/50
                  bg-white/90 px-5 py-2.5 text-[#41533b] dark:text-[#1D281E] shadow-md
                  transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  {/* Rating */}
                  <div className="mb-3 flex items-center gap-2">
                    <span className="font-bold text-[#FFD700] drop-shadow-[0_0_5px_#FFD700]">
                      {"★".repeat(review.rating)}
                      {"☆".repeat(5 - review.rating)}
                    </span>
                    <span className="text-sm text-[#41533b]/70 dark:text-[#1D281E]/70">Rated: {review.rating} stars</span>
                  </div>

                  <h3 className="mb-2 text-sm font-semibold text-[#41533b]/70 dark:text-[#1D281E]/70">
                    <i>{walk.title}</i>
                  </h3>

                  <p className="leading-relaxed">
                    <span className="font-semibold">{review.author?.username}:</span>
                    <span className="ml-2">{review.body}</span>
                  </p>

                  {isAuthor && (
                    <div className="flex justify-end">
                      <button type="button" onClick={() => handleDeleteReview(review._id)}
                        className={`mt-1 text-red-600 hover:text-red-400 hover:scale-110
                          transition-all ease-in-out duration-300`}
                      >
                        <Trash2Icon size={25} className=""/>
                      </button>
                    </div>
                  )}
                </article>
              ))}

              {(!walk.reviews || walk.reviews.length === 0) && (
                <p className="rounded-lg bg-white/80 p-5 text-center
                  text-[#41533b]/70 dark:text-[#1D281E]/70">
                  No reviews yet. Be the first to leave one!
                </p>
              )}

            </section>
          </aside>
        </section>
      </section>
    </>
  );
}

export default Walk;