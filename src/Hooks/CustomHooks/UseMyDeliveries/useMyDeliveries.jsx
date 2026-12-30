import { useQuery } from "@tanstack/react-query";
// import useAxiosSecure from "../UseAxiosSecure/useAxiosSecure";
// import useAuth from "../UseAuth/useAuth";
import useAxiosSecure from "../UseAxiosSecure/useAxiosSecure";
import useAuth from "../UseAuth/useAuth";

const useMyDeliveries = () => {
  const axiosSecure = useAxiosSecure();
  const { user } = useAuth();

  const {
    data: deliveries = [],
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ["myDeliveries", user?.email],

    enabled: !!user?.email,

    queryFn: async () => {
      const response = await axiosSecure.get(
        `/myDeliveries/${encodeURIComponent(user.email)}`
      );

      return response.data;
    },
  });

//   console.lot('user from my deliveries',user);
  return {
    deliveries,
    isLoading,
    isError,
    error,
    refetch,
  };
};

export default useMyDeliveries;