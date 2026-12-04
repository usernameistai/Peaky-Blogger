import { useQuery } from "@tanstack/react-query";
import type { WalkDataProps } from "../types/walk";

const useWalk = (id: string | undefined) => {
  return useQuery({
    queryKey: ['walk', id],
    enabled: Boolean(id),
    queryFn: async () => {
      const res = await fetch(`/api/walks/${id}`);

      const data  = await res.json();

      console.log("Fetching walk:", id);

      if (!res.ok) {
        throw new Error(data.message || "Unable to retrieve walk")
      }

      return data.walk as WalkDataProps;
    }
  })
};

export default useWalk;