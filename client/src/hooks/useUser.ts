import { useQuery } from "@tanstack/react-query";

const useUser = () => {
  return useQuery({
    queryKey: ["user"],
    queryFn: async () => {
      const res = await fetch("/api/current-user", {
        credentials: "include"
      });

      if (res.status === 401) return null;

      if (!res.ok) {
        throw new Error("Failed to fetch user");
      }

      const data = await res.json();
      return data.user;
    },
    retry: false,
    staleTime: 1000 * 3600 * 5,
    gcTime: 1000 * 60 * 5,
  });
};

export default useUser;