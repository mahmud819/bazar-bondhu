import React from 'react';
import useAxiosSecure from '../UseAxiosSecure/useAxiosSecure';
import { useQuery } from '@tanstack/react-query';

const useAllOrders = () => {

    const axiosSecure = useAxiosSecure();
    const {refetch,
        isError,
        error,
        isLoading,
        isFetching,data:allOrders=[]}=useQuery({
        queryKey:['allOrders'],
        // enabled: !loading,
        queryFn: async()=>{
            const res = await axiosSecure.get('/allOrders')
            return res?.data
        }
    })
    return {refetch,
        isError,
        error,
        isLoading,
        isFetching,allOrders}
};

export default useAllOrders;