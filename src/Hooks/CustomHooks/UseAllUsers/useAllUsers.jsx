import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "../UseAxiosSecure/useAxiosSecure";
// import useAxiosPublic from "../UseAxiosPublic/useAxiosPublic";

const useAllUsers = () => {
  const axiosSecure = useAxiosSecure();

  const {data:users=[], isLoading, isFetching, isError, error, refetch} = useQuery({
    queryKey: ["allUsers"],
    queryFn: async () => {
      const response = await axiosSecure.get("/allUsers");
      return response.data;
    },
  });

  return {
    users,
    isLoading,
    isFetching,
    isError,
    error,
    refetch,
  };
};

export default useAllUsers;
