import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "../UseAxiosSecure/useAxiosSecure";
// import useAxiosPublic from "../UseAxiosPublic/useAxiosPublic";

const useDeliveryman = () => {
  const axiosSecure = useAxiosSecure();

  const {data:deliverymen=[], isLoading, isFetching, isError, error, refetch} = useQuery({
    queryKey: ["deliverymen"],
    queryFn: async () => {
      const response = await axiosSecure.get("/deliverymen");
      return response.data;
    },
  });

  return {
    deliverymen,
    isLoading,
    isFetching,
    isError,
    error,
    refetch,
  };
};

export default useDeliveryman;
