
import { useQuery } from "@tanstack/react-query";
import useAxiosPublic from "../UseAxiosPublic/useAxiosPublic";
import useAuth from "../UseAuth/useAuth";

const useMyProfile = () => {
  const axiosPublic = useAxiosPublic();
  const { user } = useAuth();

  const email = user?.email;

  const {
    data,
    isLoading,
    isFetching,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ["myProfile", email],

    enabled: !!email,

    queryFn: async () => {
      const response = await axiosPublic.get(
        `/users/profile/${encodeURIComponent(email)}`
      );

      return response.data.user;
    },
  });

  return {
    myProfile: data,
    isLoading,
    isFetching,
    isError,
    error,
    refetch,
  };
};

export default useMyProfile;
