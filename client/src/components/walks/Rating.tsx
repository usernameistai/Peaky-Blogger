import { useState } from "react";
import { FaStar } from "react-icons/fa6";

const Rating = () => {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);

  const displayRating = hoverRating || rating;

  return (
    <fieldset
      className="flex flex-col"
      onMouseLeave={() => setHoverRating(0)}
    >
      <div className="flex justify-between">
        <div className="flex items-center gap-1">
          {[1, 2, 3, 4, 5].map((value) => (
            <label
              key={value}
              htmlFor={`rating-${value}`}
              onMouseEnter={() => setHoverRating(value)}
              className="cursor-pointer"
            >
              <input
                id={`rating-${value}`}
                type="radio"
                name="review[rating]"
                value={value}
                checked={rating === value}
                onChange={() => setRating(value)}
                required={value === 1}
                className="peer sr-only"
              />

              <FaStar
                aria-hidden="true"
                className={`text-2xl transition-colors duration-150
                  ${displayRating >= value
                    ? "fill-[#FFD700] drop-shadow-[0_0_3px_#FFD700]"
                    : "text-stone-100"
                  }
                  peer-focus-visible:outline-2
                  peer-focus-visible:outline-offset-4
                  peer-focus-visible:outline-emerald-700`}
              />
            </label>
          ))}
        </div>

        <p className="text-xs text-stone-300">
          {rating ? `${rating} out of 5 stars` : "Select a rating"}
        </p>
      </div>
    </fieldset>
  );
};

export default Rating;