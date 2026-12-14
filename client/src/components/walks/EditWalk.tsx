import { useRef, useState, type SubmitEvent } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { FaCloudArrowUp, FaTree } from "react-icons/fa6";
import { GiForkKnifeSpoon } from "react-icons/gi";
import { Link } from "react-router-dom";
import useWalk from "../../hooks/useWalk";

const EditWalk = () => {
  const navigate = useNavigate();
  const [editError, setEditError] = useState("");
  const { id } = useParams();
  const { data: walk, isPending, error } = useWalk(id);
  const itemCountPubRest = useRef<number | null>(null);
  const itemCountCafe = useRef<number | null>(null);

  const handleEditWalk = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setEditError("");

    const formData = new FormData(e.currentTarget);

    try {
      const res = await fetch(`/api/walks/${id}`, {
        method: "PUT",
        credentials: "include",
        body: formData
      });

      const data = await res.json();

      if (!res.ok) {
        setEditError(data.message || "Unable to edit the walk");
        return;
      }

      navigate(data.redirect || "/walks");
    } catch (err) {
      console.error("Edit walk error:", err);
      setEditError("Unable to contact the server");
    }
  };

  const addMenuItemPubRest = () => {
    const foodItemPubRest = document.getElementById("foodItemPlacePubRest");
    if (!foodItemPubRest) return;

    if (itemCountPubRest.current === null) {
      itemCountPubRest.current = walk?.pubrest?.foodItems?.length ?? 0;
    };
    const itemIndexPubRest = itemCountPubRest.current++;

    foodItemPubRest.insertAdjacentHTML("beforeend", `
      <div class="food-item">
        <label class="flex text-left font-semibold tracking-wide">
          Food Item / Price
        </label>
        <div class="flex justify-between gap-2">
          <input type="text" name="walk[pubrest][foodItems][${itemIndexPubRest}][description]"
            class="peer w-full rounded-md border border-white/50
          bg-white px-4 py-2 text-[#41533b] outline-none
          focus:border-[#41533b] focus:ring-2 focus:ring-[#41533b]/30"
          />
          <input type="number" name="walk[pubrest][foodItems][${itemIndexPubRest}][price]" 
            placeholder="0.0" min="0" step="0.01" 
            class="peer w-1/3 sm:w-fit rounded-md border border-white/50
          bg-white px-4 py-2 text-[#41533b] outline-none
          focus:border-[#41533b] focus:ring-2 focus:ring-[#41533b]/30"
          />
          <button type="button"
            class="px-4 py-2 bg-red-300 text-sm text-red-500
            rounded-md font-semibold hover:text-red-700"
          >
            <span class="hidden sm:inline-flex">Remove</span>
            <span class="inline-flex sm:hidden">-</span>
          </button>
        </div>
      </div>
    `);

    
    const newItem = foodItemPubRest.querySelector(".food-item:last-child");
    newItem?.querySelector("button")?.addEventListener("click", () => {
      newItem.remove();
    });
  };
  
  const addMenuItemCafe = () => {
    const foodItemCafe = document.getElementById("foodItemPlaceCafe");
    if (!foodItemCafe) return;

    if (itemCountCafe.current === null) {
      itemCountCafe.current = walk?.cafe?.foodItems?.length ?? 0;
    };
    const itemIndexCafe = itemCountCafe.current++;

    foodItemCafe.insertAdjacentHTML("beforeend", `
      <div class="food-item-cafe">
        <label class="flex text-left font-semibold tracking-wide">
          Food Item / Price
        </label>
        <div class="flex justify-between gap-2">
          <input type="text" name="walk[cafe][foodItems][${itemIndexCafe}][description]"
            class="peer w-full rounded-md border border-white/50
          bg-white px-4 py-2 text-[#41533b] outline-none
          focus:border-[#41533b] focus:ring-2 focus:ring-[#41533b]/30"
          />
          <input type="number" name="walk[cafe][foodItems][${itemIndexCafe}][price]" 
            placeholder="0.0" min="0" step="0.01" 
            class="peer w-1/3 sm:w-fit rounded-md border border-white/50
          bg-white px-4 py-2 text-[#41533b] outline-none
          focus:border-[#41533b] focus:ring-2 focus:ring-[#41533b]/30"
          />
          <button type="button"
            class="px-4 py-2 bg-red-300 text-sm text-red-500
            rounded-md font-semibold hover:text-red-700"
          >
            <span class="hidden sm:inline-flex">Remove</span>
            <span class="inline-flex sm:hidden">-</span>
          </button>
        </div>
      </div>
    `);

    const newItem = foodItemCafe.querySelector(".food-item-cafe:last-child");
    newItem?.querySelector("button")?.addEventListener("click", () => {
      newItem.remove();
    });
  };

  if (isPending) return <p>Loading walk...</p>;

  if (error) return <p>{error.message}</p>;

  if (!walk) return <p>Walk not found.</p>;

  return (
    <>
      <section className='flex flex-col bg-[url("/images/background.webp")] 
        bg-no-repeat bg-left sm:bg-center lg:bg-right bg-cover text-center 
        w-full no-select'
      >
        <section aria-label="Homehub" className="flex flex-col items-center justify-center
          text-[#41533b] space-y-10 backdrop-blur-lg border border-white
          w-full max-w-6xl mx-auto mb-10 px-8 pt-8 pb-4"
        >
          <h1 className="flex flex-col sm:flex-row text-3xl sm:text-5xl font-bold">
            <div className="flex flex-row gap-2 items-center">
              <FaTree className=""/>
              <GiForkKnifeSpoon className="-translate-x-2.5 " /> 
              <span>Edit {walk.title}</span>
            </div> 
          </h1>
          <h2 className="max-w-6xl font-medium">
            Here is the walk so it can be edited etc.
          </h2>
        </section>

        <section className='flex justify-between items-center my-2 mx-12.5 sm:mx-30 lg:mx-150 text-[#41533b] text-[10px] sm:text-[12px] font-mono font-bold tracking-[2px]'>
          <div className='uppercase'>// SECTOR: EDIT {walk.title}</div>
          <div>STATUS: IMMEDIATELY</div>
        </section>
        <section className="relative mb-10">
          <span aria-hidden="true" className="pointer-events-none absolute 
            -top-5 -left-1 sm:left-17.5 lg:left-135 h-10 w-10 border-l-3 
            border-t-3 border-[#41533b] drop-shadow-[0_0_6px_rgba(65,83,59,0.85)]"
          />
          <span aria-hidden="true" className="pointer-events-none absolute 
            -bottom-5 -right-1 sm:right-17.5 lg:right-135 h-10 w-10 border-b-3 
            border-r-3 border-[#41533b] drop-shadow-[0_0_6px_rgba(65,83,59,0.85)]"
          />
          {error && (
            <p className="mx-auto mb-4 w-full max-w-3xl rounded-md bg-red-100 p-3 text-center font-semibold text-red-800">
              {error}
            </p>
          )}
          <form noValidate onSubmit={handleEditWalk}
            className="mx-auto flex w-full max-w-3xl flex-col space-y-5 rounded-lg border
             border-white/50 bg-[#41533b]/70 p-6 sm:p-8 text-white backdrop-blur-md
              inset-shadow-[0_0_25px_rgba(255,255,255,0.25)]"
          >
            {editError && (
              <p className="rounded-md bg-red-100 p-3 text-center font-semibold text-red-800">
                {editError}
              </p>
            )}
            {/* Title */}
            <div className="space-y-2">
              <label htmlFor="title" className="flex text-left font-semibold tracking-wide">
                Title
              </label>
              <input className="peer w-full rounded-md border border-white/50
                bg-white px-4 py-2 text-[#41533b] outline-none
                focus:border-[#41533b] focus:ring-2 focus:ring-[#41533b]/30"
                type="text" name="walk[title]" id="title" defaultValue={walk.title} required
              />
              <p className="hidden text-sm text-green-100 peer-valid:block">
                Looking good! Nice name...
              </p>
            </div>

            {/* Location */}
            <div className="space-y-2">
              <label htmlFor="location" className="flex text-left font-semibold tracking-wide">
                Walk Location (inc. location, county)
              </label>
              <input className="peer w-full rounded-md border border-white/50 bg-white 
                px-4 py-2 text-[#41533b] outline-none focus:border-[#41533b] focus:ring-2
                focus:ring-[#41533b]/30"
                type="text" name="walk[location]" id="location" defaultValue={walk.location} required
              />
              <p className="hidden text-sm text-green-100 peer-valid:block">
                Looking good! Nice location...
              </p>
            </div>

            {/* Pub / Restaurant plus items for food and price */}
            <div className="space-y-2">
              <details className="cursor-pointer space-y-2">
                <summary className="group relative flex justify-between font-semibold tracking-wide
                 hover:text-[#41533b] transition-all duration-200 ease-in-out"
                >
                  <span>Public House / Restaurant</span>
                  <span className="absolute top-3 left-20 h-0.5 w-7/8 overflow-hidden">
                    <span className="absolute left-42 top-0 h-full w-full bg-[#41533b]
                      shadow-[0_0_10px_#22d3ee] opacity-0 group-hover:opacity-100
                      group-hover:animate-knight-rider transition-all duration-200 ease-in-out"
                    />
                  </span>
                </summary>
                <input type="text" name="walk[pubrest][title]" defaultValue={walk.pubrest?.title} id="title"
                  className="peer w-full rounded-md border border-white/50 bg-white 
                    px-4 py-2 text-[#41533b] outline-none focus:border-[#41533b]
                    focus:ring-2 focus:ring-[#41533b]/30"
                />
                <div className="flex flex-col">
                  <label className="flex text-left font-semibold tracking-wide">
                    Food Item / Price
                  </label>
                  {walk.pubrest?.foodItems?.map((food, index) => (
                    <div key={index} className="flex justify-between gap-2">
                      <input type="text" name={`walk[pubrest][foodItems][${index}][description]`}
                        defaultValue={food.description}
                        className="peer w-full mb-2 rounded-md border border-white/50 bg-white 
                          px-4 py-2 text-[#41533b] outline-none focus:border-[#41533b] 
                          focus:ring-2 focus:ring-[#41533b]/30"
                      />
                      <input type="number" name={`walk[pubrest][foodItems][${index}][price]`} 
                        defaultValue={food.price}
                        id="" placeholder="0.0" min="0" step="0.01" 
                        className="peer w-1/4 sm:w-fit mb-2 rounded-md border border-white/50 bg-white
                          px-4 py-2 text-[#41533b] outline-none focus:border-[#41533b]
                          focus:ring-2 focus:ring-[#41533b]/30"
                      />
                    </div>
                  ))}
                </div>
                <button type="button" onClick={addMenuItemPubRest} className="group flex justify-end items-right text-right rounded-md border
                  border-[#41533b]/70 bg-[#41533b]/90 px-4 py-3 text-sm font-bold 
                  tracking-[0.15em] text-white shadow-[3px_3px_3px_#41533b] 
                  inset-shadow-[0_0_10px_rgba(255,255,255,0.2)] transition-all duration-200
                  hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none hover:bg-[#34432f]
                  focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#41533b]"
                >
                  + Add more items
                </button>
                <div id="foodItemPlacePubRest" />

              </details>
            </div>

            {/* Cafe plus items for food and price */}
            <div className="space-y-2">
              <details className="cursor-pointer space-y-2">
                <summary className="group relative flex justify-between font-semibold tracking-wide
                 hover:text-[#41533b] transition-all duration-200 ease-in-out"
                >
                  <span>Cafe</span>
                  <span className="absolute top-3 left-20 h-0.5 w-7/8 overflow-hidden">
                    <span className="absolute left-42 top-0 h-full w-full bg-[#41533b]
                      shadow-[0_0_10px_#22d3ee] opacity-0 group-hover:opacity-100
                      group-hover:animate-knight-rider transition-all duration-200 ease-in-out"
                    />
                  </span>
                </summary>
                <input type="text" name="walk[cafe][title]" defaultValue={walk.cafe?.title} id="title"
                  className="peer w-full rounded-md border border-white/50
                    bg-white px-4 py-2 text-[#41533b] outline-none
                    focus:border-[#41533b] focus:ring-2 focus:ring-[#41533b]/30"
                />
                <div className="flex flex-col">
                  <label className="flex text-left font-semibold tracking-wide">
                    Food Item / Price
                  </label>
                  {walk.cafe?.foodItems?.map((food, index) => (
                    <div key={index} className="flex justify-between gap-2">
                      <input type="text" name={`walk[cafe][foodItems][${index}][description]`}
                        defaultValue={food.description}
                        className="peer w-full mb-2 rounded-md border border-white/50 bg-white 
                          px-4 py-2 text-[#41533b] outline-none focus:border-[#41533b] 
                          focus:ring-2 focus:ring-[#41533b]/30"
                      />
                      <input type="number" name={`walk[cafe][foodItems][${index}][price]`} 
                        defaultValue={food.price}
                        id="" placeholder="0.0" min="0" step="0.01" 
                        className="peer w-1/4 sm:w-fit mb-2 rounded-md border border-white/50 bg-white
                          px-4 py-2 text-[#41533b] outline-none focus:border-[#41533b]
                          focus:ring-2 focus:ring-[#41533b]/30"
                      />
                    </div>
                  ))}
                </div>
                <button type="button" onClick={addMenuItemCafe} className="group flex justify-end items-right text-right rounded-md border
                  border-[#41533b]/70 bg-[#41533b]/90 px-4 py-3 text-sm font-bold 
                  tracking-[0.15em] text-white shadow-[3px_3px_3px_#41533b] 
                  inset-shadow-[0_0_10px_rgba(255,255,255,0.2)] transition-all duration-200
                  hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none hover:bg-[#34432f]
                  focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#41533b]"
                >
                  + Add more items
                </button>
                <div id="foodItemPlaceCafe" />
              </details>
            </div>

            {/* Picnic Spots */}
            <div className="space-y-2">
              <label htmlFor="picnicspot" className="flex text-left font-semibold tracking-wide">
                Picnic Spot
              </label>
              <textarea name="walk[picnicspot]" defaultValue={walk.picnicspot ?? ""} id="picnicspot" 
                className="peer min-h-32 w-full resize-y rounded-md border border-white/50
                bg-white px-4 py-2 text-[#41533b] outline-none focus:border-[#41533b] focus:ring-2
                focus:ring-[#41533b]/30"
              />
            </div>

            {/* Description */}
            <div className="space-y-2">
              <label htmlFor="description" className="flex text-left font-semibold tracking-wide">
                Description
              </label>
              <textarea className="peer min-h-32 w-full resize-y rounded-md border border-white/50
               bg-white px-4 py-2 text-[#41533b] outline-none focus:border-[#41533b] focus:ring-2
               focus:ring-[#41533b]/30" id="description" name="walk[description]" 
               defaultValue={walk.description} required
              />
              <p className="hidden text-sm text-green-100 peer-valid:block">
                Looking good! Nice description of your time...
              </p>
            </div>

            This is words

            {/* Price */}
            <div className="space-y-2">
              <label htmlFor="price" className="flex text-left font-semibold tracking-wide">
                Parking
              </label>
              <div className="relative">
                <span className="absolute left-0 top-0 flex h-full items-center
                  rounded-l-md bg-[#41533b] px-4 font-semibold text-white">
                  £
                </span>
                <input className="peer w-full rounded-md border border-white/50
                  bg-white py-2 pl-14 pr-4 text-[#41533b] outline-none
                  focus:border-[#41533b] focus:ring-2 focus:ring-[#41533b]/30"
                  type="number" id="price" placeholder="0.00" name="walk[price]"
                  min="0" step="0.01" defaultValue={walk.price} required
                />
              </div>
              <p className="hidden text-sm text-green-100 peer-valid:block">
                Looking good! Nice pricing...
              </p>
            </div>

            {/* Images */}
            <div className="space-y-2">
              <label htmlFor="image" className="flex items-center gap-2 font-semibold tracking-wide">
                Image(s)
                <FaCloudArrowUp size={20} />
              </label>
              <input type="file" name="image" id="image" multiple
                className="block w-full cursor-pointer rounded-md border border-white/50
                bg-white/90 text-[#41533b] file:mr-4 file:cursor-pointer file:border-0
                file:bg-[#41533b] file:px-4 file:py-2 file:font-semibold file:text-white
                hover:file:bg-[#34432f]"
              />
            </div>

            {/* Submit */}
            <div className="pt-2">
              <button type="submit" className="group w-full text-center rounded-md border
                border-[#41533b]/70 bg-[#41533b]/90 px-4 py-3 text-sm font-bold 
                tracking-[0.15em] text-white shadow-[3px_3px_3px_#41533b] 
                inset-shadow-[0_0_10px_rgba(255,255,255,0.2)] transition-all duration-200
                hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none hover:bg-[#34432f]
                focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#41533b]"
              >
                Edit / Update Walk
              </button>
            </div>

            {/* All Walks */}
            <div>
              <Link to="/walks" className="group w-fit text-center rounded-md border
                border-[#41533b]/70 bg-[#41533b]/90 px-4 py-3 text-sm font-bold 
                tracking-[0.15em] text-white shadow-[3px_3px_3px_#41533b] 
                inset-shadow-[0_0_10px_rgba(255,255,255,0.2)] transition-all duration-200
                hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none hover:bg-[#34432f]
                focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#41533b]"
              >
                All Walks
              </Link>
            </div>
          </form>
        </section>
      </section>
    </>
  );
};

export default EditWalk;