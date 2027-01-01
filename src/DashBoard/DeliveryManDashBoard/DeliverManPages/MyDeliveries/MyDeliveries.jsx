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

  const { deliveries, isLoading, isError, error, refetch } = useMyDeliveries();

  console.log(deliveries);

  const [updatingId, setUpdatingId] = useState(null);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const { user } = useAuth();
  console.log("user from my deliveris", user.email);

  // Change delivery status
  const handleStatusChange = async (orderId, newStatus) => {
    console.log("orderId and newStatus", orderId, newStatus);
    try {
      setUpdatingId(orderId);

      const response = await axiosSecure.patch(`/orders/status/${orderId}`, {
        status: newStatus,
      });

      if (response.data.success) {
        await refetch();
      }
    } catch (error) {
      console.error("Status update failed:", error);
      alert(
        error.response?.data?.message || "Failed to update delivery status",
      );
    } finally {
      setUpdatingId(null);
    }
  };

  // Status badge colors
  const getStatusColor = (status) => {
    console.log("staus from my deliveries", status);
    switch (status) {
      case "delivered":
        return "bg-green-100 text-green-700";

      case "on the way":
        return "bg-purple-100 text-purple-700";

      case "pending":
        return "bg-orange-100 text-orange-700";

      case "processing":
        return "bg-blue-100 text-blue-700";

      case "cancelled":
        return "bg-red-100 text-red-700";

      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  // const statusStyle = {
  //   pending: "bg-orange-100 text-orange-700",
  //   processing: "bg-blue-100 text-blue-700",
  //   "on the way": "bg-purple-100 text-purple-700",
  //   delivered: "bg-green-100 text-green-700",
  //   cancelled: "bg-red-100 text-red-700",
  // };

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
        <button onClick={() => refetch()} className="ml-3 underline">
          Try again
        </button>
      </div>
    );
  }

  // time show function
  const formatDateTime = (date) => {
    return new Date(date).toLocaleString("en-BD", {
      timeZone: "Asia/Dhaka",
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">My Deliveries</h1>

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

          <p className="text-sm text-gray-500">Pending</p>

          <h2 className="text-2xl font-bold">
            {deliveries.filter((item) => item.status === "pending").length}
          </h2>
        </div>

        <div className="rounded-xl bg-blue-50 p-4">
          <Truck className="mb-2 text-blue-600" size={24} />

          <p className="text-sm text-gray-500">On the Way</p>

          <h2 className="text-2xl font-bold">
            {deliveries.filter((item) => item.status === "on the way").length}
          </h2>
        </div>

        <div className="rounded-xl bg-green-50 p-4">
          <CheckCircle className="mb-2 text-green-600" size={24} />

          <p className="text-sm text-gray-500">Delivered</p>

          <h2 className="text-2xl font-bold">
            {deliveries.filter((item) => item.status === "delivered").length}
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
                <th className="p-4">Customer Number</th>
                <th className="p-4">Address</th>
                <th className="p-4">Delivery Time</th>
                <th className="p-4">Status</th>
                <th className="p-4">Change Status</th>
              </tr>
            </thead>

            <tbody>
              {deliveries.length === 0 ? (
                <tr>
                  <td colSpan="6" className="py-12 text-center text-gray-500">
                    <Package size={35} className="mx-auto mb-2 text-gray-300" />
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
                      {delivery.phoneNumber || delivery.phoneNumber || "N/A"}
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
                    {/* console.log('from my deliveries', delivert.status) */}
                    <td className="p-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusColor(
                          delivery.status,
                        )}`}
                      >
                        {delivery.status || "pending"}
                      </span>
                    </td>

                    {/* view details  */}

                    <td className="p-4 font-semibold">
                      {/* ৳{displayValue(order?.amount, "0")} */}
                      <button
                        onClick={() => setSelectedOrder(delivery)}
                        className="rounded-lg py-2 px-1 bg-blue-200 hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                      >
                        Details
                      </button>
                    </td>

                    {/* Change Status */}
                    <td className="p-4">
                      <select
                        value={delivery.status || "pending"}
                        disabled={
                          updatingId === delivery._id ||
                          delivery.status === "Delivered"
                        }
                        onChange={(e) =>
                          handleStatusChange(delivery._id, e.target.value)
                        }
                        className="select select-bordered select-sm w-36"
                      >
                        <option value="pending">Pending</option>

                        <option value="processing">Processing</option>

                        <option value="on the way">On the Way</option>

                        <option value="delivered">Delivered</option>

                        <option value="cancelled">Cancelled</option>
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
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-800">Order Details</h2>

              <button
                onClick={() => setSelectedOrder(null)}
                className="text-2xl text-gray-400 hover:text-gray-700"
              >
                &times;
              </button>
            </div>

            <div className="space-y-3 text-sm">
              <p>
                <strong>Order Id:</strong> {selectedOrder?.orderId}
              </p>
              <p>
                <strong>Short Order Id:</strong> {selectedOrder?.shortOrderId}
              </p>
              <p>
                <strong>
                  Order Time: {formatDateTime(selectedOrder?.createdAt)}
                </strong>
              </p>
              <p>
                <strong>Delivery Time:</strong> {selectedOrder?.deliveryTime}
              </p>
              <p>
                <strong>Phone:</strong> {selectedOrder?.phoneNumber}
              </p>
              <p>
                <strong>Address:</strong> {selectedOrder?.address}
              </p>
              <p>
                <strong>Notes:</strong> {selectedOrder?.notes}
              </p>
              <p>
                <strong>Status:</strong> {selectedOrder?.status}
              </p>
              <p>
                <strong>Delivery Fee:</strong>{" "}
                {selectedOrder?.deliveryFee
                  ? selectedOrder?.deliveryFee
                  : "N/A"}
              </p>
              <p>
                <strong>Items:</strong> {selectedOrder?.items}
              </p>
              <p>
                <strong>
                  Last Updated: {formatDateTime(selectedOrder?.updatedAt)}
                </strong>
              </p>
              <p>
                <strong>
                  Deliveryman Assigned date:{" "}
                  {formatDateTime(selectedOrder?.assignedAt)}
                </strong>
              </p>
            </div>

            <button
              onClick={() => setSelectedOrder(null)}
              className="mt-6 w-full rounded-lg bg-green-600 py-2.5 font-semibold text-white hover:bg-green-700"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyDeliveries;
