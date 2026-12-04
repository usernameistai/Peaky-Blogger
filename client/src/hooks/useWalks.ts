import { useQuery } from "@tanstack/react-query"
import type { WalkListItemProps } from "../types/walk";

const useWalks = () => {
  return useQuery({
    queryKey: ["walks"],
    queryFn: async () => {
      const res = await fetch("/api/walks");

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Unable to retrieve walks");
      }

      return data.walks as WalkListItemProps[];
    }
  });
};

export default useWalks;