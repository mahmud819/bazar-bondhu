import { useQuery } from "@tanstack/react-query";
import useAxiosPublic from "../UseAxiosPublic/useAxiosPublic";

const useAllUsers = () => {
  const axiosPublic = useAxiosPublic();

  const query = useQuery({
    queryKey: ["users"],
    queryFn: async () => {
      const response = await axiosPublic.get("/users");
      return response.data;
    },
  });

  return {
    users: query.data ?? [],
    isLoading: query.isLoading,
    isFetching: query.isFetching,
    isError: query.isError,
    error: query.error,
    refetch: query.refetch,
  };
};

export default useAllUsers;
