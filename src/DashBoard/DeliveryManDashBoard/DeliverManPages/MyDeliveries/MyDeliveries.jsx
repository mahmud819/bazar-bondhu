
// import React from "react";
// import { MapPin, Clock } from "lucide-react";

// const MyDeliveries = () => {

//   const deliveries = [
//     {
//       id: "#BB1234",
//       customer: "Rahim Ahmed",
//       address: "Uttara, Dhaka",
//       time: "10:30 AM",
//       status: "Pending",
//     },
//     {
//       id: "#BB1233",
//       customer: "Karim Hossain",
//       address: "Mirpur, Dhaka",
//       time: "11:15 AM",
//       status: "On the Way",
//     },
//     {
//       id: "#BB1232",
//       customer: "Nurul Islam",
//       address: "Dhanmondi, Dhaka",
//       time: "12:00 PM",
//       status: "Pending",
//     },
//     {
//       id: "#BB1231",
//       customer: "Sumi Akter",
//       address: "Mohammadpur, Dhaka",
//       time: "01:30 PM",
//       status: "Delivered",
//     },
//   ];

//   return (
//     <div className="space-y-6">

//       <div>
//         <h1 className="text-2xl font-bold text-slate-800">
//           My Deliveries
//         </h1>
//         <p className="mt-1 text-sm text-gray-500">
//           Manage your assigned delivery orders
//         </p>
//       </div>

//       <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">

//         <div className="overflow-x-auto">

//           <table className="w-full min-w-[650px] text-left text-sm">

//             <thead className="bg-slate-50">
//               <tr>
//                 <th className="p-4">Order ID</th>
//                 <th className="p-4">Customer</th>
//                 <th className="p-4">Address</th>
//                 <th className="p-4">Time</th>
//                 <th className="p-4">Status</th>
//               </tr>
//             </thead>

//             <tbody>
//               {deliveries.map((delivery) => (

//                 <tr key={delivery.id} className="border-b border-gray-100">

//                   <td className="p-4 font-semibold">
//                     {delivery.id}
//                   </td>

//                   <td className="p-4">
//                     {delivery.customer}
//                   </td>

//                   <td className="p-4">
//                     <span className="flex items-center gap-1 text-gray-600">
//                       <MapPin size={15} />
//                       {delivery.address}
//                     </span>
//                   </td>

//                   <td className="p-4">
//                     <span className="flex items-center gap-1 text-gray-600">
//                       <Clock size={15} />
//                       {delivery.time}
//                     </span>
//                   </td>

//                   <td className="p-4">
//                     <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
//                       delivery.status === "Delivered"
//                         ? "bg-green-100 text-green-700"
//                         : delivery.status === "Pending"
//                         ? "bg-orange-100 text-orange-700"
//                         : "bg-blue-100 text-blue-700"
//                     }`}>
//                       {delivery.status}
//                     </span>
//                   </td>

//                 </tr>

//               ))}
//             </tbody>

//           </table>

//         </div>

//       </div>

//     </div>
//   );
// };

// export default MyDeliveries;




import React, { useState } from "react";
import {
  MapPin,
  Clock,
  RefreshCw,
  Package,
  CheckCircle,
  Truck,
} from "lucide-react";

import useAxiosSecure from "../../../../Hooks/CustomHooks/UseAxiosSecure/useAxiosSecure";
import useMyDeliveries from "../../../../Hooks/CustomHooks/UseMyDeliveries/useMyDeliveries";
import useAuth from "../../../../Hooks/CustomHooks/UseAuth/useAuth";

const MyDeliveries = () => {
  const axiosSecure = useAxiosSecure();

  const {
    deliveries,
    isLoading,
    isError,
    error,
    refetch,
  } = useMyDeliveries();

  console.log(deliveries);

  const [updatingId, setUpdatingId] = useState(null);
  const {user} = useAuth();
  console.log('user from my deliveris',user.email);

  // Change delivery status
  const handleStatusChange = async (orderId, newStatus) => {
    try {
      setUpdatingId(orderId);

      const response = await axiosSecure.patch(
        `/orders/status/${orderId}`,
        {
          status: newStatus,
        }
      );

      if (response.data.success) {
        await refetch();
      }

    } catch (error) {
      console.error("Status update failed:", error);
      alert(
        error.response?.data?.message ||
        "Failed to update delivery status"
      );
    } finally {
      setUpdatingId(null);
    }
  };

  // Status badge colors
  const getStatusColor = (status) => {
    switch (status) {
      case "Delivered":
        return "bg-green-100 text-green-700";

      case "On the Way":
        return "bg-blue-100 text-blue-700";

      case "Pending":
        return "bg-orange-100 text-orange-700";

      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  if (isLoading) {
    return (
      <div className="flex min-h-60 items-center justify-center">
        <span className="loading loading-spinner loading-lg text-green-600"></span>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="rounded-xl bg-red-50 p-5 text-red-600">
        Failed to load deliveries: {error?.message}
        <button
          onClick={() => refetch()}
          className="ml-3 underline"
        >
          Try again
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">

        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            My Deliveries
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Manage your assigned delivery orders
          </p>
        </div>

        <button
          onClick={() => refetch()}
          className="flex items-center gap-2 rounded-lg border px-4 py-2 text-sm hover:bg-gray-50"
        >
          <RefreshCw size={16} />
          Refresh
        </button>

      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">

        <div className="rounded-xl bg-orange-50 p-4">
          <Package className="mb-2 text-orange-600" size={24} />

          <p className="text-sm text-gray-500">
            Pending
          </p>

          <h2 className="text-2xl font-bold">
            {deliveries.filter(
              (item) => item.status === "Pending"
            ).length}
          </h2>
        </div>

        <div className="rounded-xl bg-blue-50 p-4">
          <Truck className="mb-2 text-blue-600" size={24} />

          <p className="text-sm text-gray-500">
            On the Way
          </p>

          <h2 className="text-2xl font-bold">
            {deliveries.filter(
              (item) => item.status === "On the Way"
            ).length}
          </h2>
        </div>

        <div className="rounded-xl bg-green-50 p-4">
          <CheckCircle className="mb-2 text-green-600" size={24} />

          <p className="text-sm text-gray-500">
            Delivered
          </p>

          <h2 className="text-2xl font-bold">
            {deliveries.filter(
              (item) => item.status === "Delivered"
            ).length}
          </h2>
        </div>

      </div>

      {/* Delivery Table */}
      <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">

        <div className="mb-4">
          <h2 className="text-lg font-semibold text-slate-800">
            Assigned Orders ({deliveries.length})
          </h2>
        </div>

        <div className="overflow-x-auto">

          <table className="w-full min-w-[850px] text-left text-sm">

            <thead className="bg-slate-50 text-slate-600">
              <tr>
                <th className="p-4">Order ID</th>
                <th className="p-4">Customer</th>
                <th className="p-4">Address</th>
                <th className="p-4">Delivery Time</th>
                <th className="p-4">Status</th>
                <th className="p-4">Change Status</th>
              </tr>
            </thead>

            <tbody>

              {deliveries.length === 0 ? (

                <tr>
                  <td
                    colSpan="6"
                    className="py-12 text-center text-gray-500"
                  >
                    <Package
                      size={35}
                      className="mx-auto mb-2 text-gray-300"
                    />

                    No deliveries assigned yet.
                  </td>
                </tr>

              ) : (

                deliveries.map((delivery) => (

                  <tr
                    key={delivery._id}
                    className="border-b border-gray-100 hover:bg-slate-50"
                  >

                    {/* Order ID */}
                    <td className="p-4 font-semibold">
                      {delivery.shortOrderId ||
                        delivery.orderId ||
                        delivery._id}
                    </td>

                    {/* Customer */}
                    <td className="p-4">
                      {delivery.customerName ||
                        delivery.name ||
                        "N/A"}
                    </td>

                    {/* Address */}
                    <td className="p-4">
                      <span className="flex items-center gap-1 text-gray-600">
                        <MapPin size={15} />
                        {delivery.address || "N/A"}
                      </span>
                    </td>

                    {/* Delivery Time */}
                    <td className="p-4">
                      <span className="flex items-center gap-1 text-gray-600">
                        <Clock size={15} />
                        {delivery.deliveryTime || "N/A"}
                      </span>
                    </td>

                    {/* Current Status */}
                    <td className="p-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusColor(
                          delivery.status
                        )}`}
                      >
                        {delivery.status || "Pending"}
                      </span>
                    </td>

                    {/* Change Status */}
                    <td className="p-4">

                      <select
                        value={delivery.status || "Pending"}
                        disabled={
                          updatingId === delivery._id ||
                          delivery.status === "Delivered"
                        }
                        onChange={(e) =>
                          handleStatusChange(
                            delivery._id,
                            e.target.value
                          )
                        }
                        className="select select-bordered select-sm w-36"
                      >

                        <option value="Pending">
                          Pending
                        </option>

                        <option value="On the Way">
                          On the Way
                        </option>

                        <option value="Delivered">
                          Delivered
                        </option>

                      </select>

                      {updatingId === delivery._id && (
                        <span className="ml-2 loading loading-spinner loading-xs"></span>
                      )}

                    </td>

                  </tr>

                ))

              )}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
};

export default MyDeliveries;
