
// import { useQuery } from "@tanstack/react-query";
// import useAxiosSecure from "../UseAxiosSecure/useAxiosSecure";

// const useMyOrders = () => {
//   const axiosSecure = useAxiosSecure();

//   const {
//     data,
//     isLoading,
//     isFetching,
//     isError,
//     error,
//     refetch,
//   } = useQuery({
//     queryKey: ["myOrders"],

//     queryFn: async () => {
//       const response = await axiosSecure.get("/my-orders");
//       return response.data.orders || [];
//     },
//   });

//   return {
//     myOrders: data || [],
//     isLoading,
//     isFetching,
//     isError,
//     error,
//     refetch,
//   };
// };

// export default useMyOrders;

import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "../UseAxiosSecure/useAxiosSecure";
import useAuth from "../UseAuth/useAuth";

const useMyOrders = () => {
  const axiosSecure = useAxiosSecure();
  const { user } = useAuth();

  const {
    data,
    isLoading,
    isFetching,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ["myOrders", user?.email],

    enabled: !!user?.email,

    queryFn: async () => {
      const response = await axiosSecure.get(
        `/my-orders?email=${encodeURIComponent(user.email)}`
      );

      return  response.data.orders || [];
    },
  });

  return {
    myOrders: data || [],
    isLoading: !user?.email || isLoading,
    isFetching,
    isError,
    error,
    refetch,
  };
};

export default useMyOrders;