
// import React, { useState } from "react";

// import {
//   Search,
//   ShoppingBag,
//   Clock,
//   Truck,
//   CheckCircle,
//   Eye,
//   CalendarDays,
//   Package,
// } from "lucide-react";

// const MyOrders = () => {

//   const [activeFilter, setActiveFilter] = useState("All");
//   const [searchTerm, setSearchTerm] = useState("");

//   // Sample order data
//   const orders = [
//     {
//       id: "#BB1234",
//       date: "Apr 25, 2025",
//       items: 5,
//       products: "Vegetables, Rice, Milk",
//       amount: 1250,
//       status: "Delivered",
//     },
//     {
//       id: "#BB1233",
//       date: "Apr 22, 2025",
//       items: 3,
//       products: "Fruits, Eggs, Milk",
//       amount: 850,
//       status: "Processing",
//     },
//     {
//       id: "#BB1232",
//       date: "Apr 20, 2025",
//       items: 7,
//       products: "Rice, Oil, Vegetables",
//       amount: 1560,
//       status: "On the Way",
//     },
//     {
//       id: "#BB1231",
//       date: "Apr 18, 2025",
//       items: 4,
//       products: "Snacks, Fruits",
//       amount: 730,
//       status: "Delivered",
//     },
//     {
//       id: "#BB1230",
//       date: "Apr 15, 2025",
//       items: 6,
//       products: "Dairy, Vegetables",
//       amount: 980,
//       status: "Cancelled",
//     },
//   ];

//   // Order statistics
//   const orderStats = [
//     {
//       title: "Total Orders",
//       value: orders.length,
//       icon: ShoppingBag,
//       color: "bg-blue-100 text-blue-600",
//     },
//     {
//       title: "Processing",
//       value: orders.filter(
//         (order) => order.status === "Processing"
//       ).length,
//       icon: Clock,
//       color: "bg-orange-100 text-orange-600",
//     },
//     {
//       title: "On the Way",
//       value: orders.filter(
//         (order) => order.status === "On the Way"
//       ).length,
//       icon: Truck,
//       color: "bg-purple-100 text-purple-600",
//     },
//     {
//       title: "Delivered",
//       value: orders.filter(
//         (order) => order.status === "Delivered"
//       ).length,
//       icon: CheckCircle,
//       color: "bg-green-100 text-green-600",
//     },
//   ];

//   // Filter options
//   const filters = [
//     "All",
//     "Processing",
//     "On the Way",
//     "Delivered",
//     "Cancelled",
//   ];

//   // Filter orders by status and search
//   const filteredOrders = orders.filter((order) => {

//     const matchesFilter =
//       activeFilter === "All" ||
//       order.status === activeFilter;

//     const matchesSearch =
//       order.id.toLowerCase().includes(
//         searchTerm.toLowerCase()
//       );

//     return matchesFilter && matchesSearch;
//   });

//   // Status badge styles
//   const getStatusStyle = (status) => {

//     switch (status) {

//       case "Delivered":
//         return "bg-green-100 text-green-700";

//       case "Processing":
//         return "bg-blue-100 text-blue-700";

//       case "On the Way":
//         return "bg-orange-100 text-orange-700";

//       case "Cancelled":
//         return "bg-red-100 text-red-700";

//       default:
//         return "bg-gray-100 text-gray-700";
//     }
//   };

//   return (
//     <div className="space-y-6">

//       {/* Page Heading */}
//       <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">

//         <div>
//           <h1 className="text-2xl font-bold text-slate-800">
//             My Orders
//           </h1>

//           <p className="mt-1 text-sm text-gray-500">
//             Track and manage all your grocery orders
//           </p>
//         </div>

//         <div className="flex items-center gap-2 text-sm text-gray-500">
//           <CalendarDays size={18} />
//           <span>Order History</span>
//         </div>

//       </div>

//       {/* Order Statistics */}
//       <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

//         {orderStats.map((stat) => {

//           const Icon = stat.icon;

//           return (
//             <div
//               key={stat.title}
//               className="flex items-center gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
//             >

//               <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${stat.color}`}>
//                 <Icon size={25} />
//               </div>

//               <div>
//                 <p className="text-sm text-gray-500">
//                   {stat.title}
//                 </p>

//                 <h2 className="mt-1 text-2xl font-bold text-slate-800">
//                   {stat.value}
//                 </h2>
//               </div>

//             </div>
//           );
//         })}

//       </div>

//       {/* Orders Table Section */}
//       <div className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:p-6">

//         {/* Section Heading */}
//         <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

//           <div>
//             <h2 className="text-lg font-bold text-slate-800">
//               All Orders
//             </h2>

//             <p className="mt-1 text-xs text-gray-500">
//               View your recent shopping activities
//             </p>
//           </div>

//           {/* Search */}
//           <div className="relative w-full sm:max-w-xs">

//             <Search
//               size={18}
//               className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
//             />

//             <input
//               type="text"
//               placeholder="Search order ID..."
//               value={searchTerm}
//               onChange={(e) => setSearchTerm(e.target.value)}
//               className="w-full rounded-full border border-gray-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
//             />

//           </div>

//         </div>

//         {/* Filter Buttons */}
//         <div className="mb-5 flex gap-2 overflow-x-auto pb-2">

//           {filters.map((filter) => (

//             <button
//               key={filter}
//               onClick={() => setActiveFilter(filter)}
//               className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition ${
//                 activeFilter === filter
//                   ? "bg-blue-600 text-white shadow-md shadow-blue-200"
//                   : "bg-slate-100 text-gray-600 hover:bg-blue-50 hover:text-blue-600"
//               }`}
//             >
//               {filter}
//             </button>

//           ))}

//         </div>

//         {/* Orders Table */}
//         <div className="overflow-x-auto">

//           <table className="w-full min-w-[750px] text-left text-sm">

//             <thead className="bg-slate-50 text-slate-700">

//               <tr>
//                 <th className="rounded-l-lg p-4">Order ID</th>
//                 <th className="p-4">Date</th>
//                 <th className="p-4">Items</th>
//                 <th className="p-4">Total Amount</th>
//                 <th className="p-4">Status</th>
//                 <th className="rounded-r-lg p-4">Action</th>
//               </tr>

//             </thead>

//             <tbody>

//               {filteredOrders.length > 0 ? (

//                 filteredOrders.map((order) => (

//                   <tr
//                     key={order.id}
//                     className="border-b border-gray-100 transition hover:bg-slate-50"
//                   >

//                     {/* Order ID */}
//                     <td className="p-4 font-semibold text-slate-800">
//                       {order.id}
//                     </td>

//                     {/* Date */}
//                     <td className="whitespace-nowrap p-4 text-gray-600">
//                       {order.date}
//                     </td>

//                     {/* Items */}
//                     <td className="p-4">

//                       <div className="flex items-center gap-2">
//                         <Package size={17} className="text-green-600" />

//                         <div>
//                           <p className="font-medium text-slate-700">
//                             {order.items} Items
//                           </p>

//                           <p className="text-xs text-gray-400">
//                             {order.products}
//                           </p>
//                         </div>
//                       </div>

//                     </td>

//                     {/* Amount */}
//                     <td className="whitespace-nowrap p-4 font-semibold text-slate-800">
//                       ৳ {order.amount.toLocaleString("en-BD")}
//                     </td>

//                     {/* Status */}
//                     <td className="p-4">

//                       <span className={`whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold ${getStatusStyle(order.status)}`}>
//                         {order.status}
//                       </span>

//                     </td>

//                     {/* Action */}
//                     <td className="p-4">

//                       <button
//                         type="button"
//                         onClick={() =>
//                           console.log("Selected order:", order.id)
//                         }
//                         className="flex items-center gap-1 rounded-lg bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-600 transition hover:bg-blue-600 hover:text-white"
//                       >
//                         <Eye size={15} />
//                         View
//                       </button>

//                     </td>

//                   </tr>

//                 ))

//               ) : (

//                 <tr>
//                   <td colSpan="6" className="py-12 text-center">

//                     <ShoppingBag
//                       size={40}
//                       className="mx-auto mb-3 text-gray-300"
//                     />

//                     <p className="font-semibold text-gray-600">
//                       No orders found!
//                     </p>

//                     <p className="mt-1 text-sm text-gray-400">
//                       Try another search or filter.
//                     </p>

//                   </td>
//                 </tr>

//               )}

//             </tbody>

//           </table>

//         </div>

//         {/* Footer */}
//         <div className="mt-5 flex flex-col justify-between gap-2 border-t border-gray-100 pt-4 text-sm text-gray-500 sm:flex-row sm:items-center">

//           <p>
//             Showing {filteredOrders.length} of {orders.length} orders
//           </p>

//           <p className="font-medium text-blue-600">
//             Thank you for shopping with Bazar Bondhu!
//           </p>

//         </div>

//       </div>

//     </div>
//   );
// };

// export default MyOrders;




import React, { useMemo, useState } from "react";
import {
  Search,
  ShoppingBag,
  Clock,
  Truck,
  CheckCircle,
  CalendarDays,
  Package,
  Eye,
  X,
  RefreshCw,
  AlertCircle,
} from "lucide-react";

import useMyOrders from "../../../../Hooks/CustomHooks/UseMyOrders/useMyOrders";

const MyOrders = () => {
  const { myOrders, isLoading, isError, error, refetch } = useMyOrders();

  const [activeFilter, setActiveFilter] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedOrder, setSelectedOrder] = useState(null);

  const filters = [
    "All",
    "Processing",
    "On the Way",
    "Delivered",
    "Cancelled",
  ];
console.log("myOrders:", myOrders); // Debugging line to check the fetched orders
  // Convert database status into display categories
  const getOrderStatus = (status) => {
    const value = String(status || "").toLowerCase().trim();

    if (["delivered", "complete", "completed"].includes(value)) {
      return "Delivered";
    }

    if (["cancelled", "canceled"].includes(value)) {
      return "Cancelled";
    }

    if (
      ["on the way", "ontheway", "out for delivery", "picked up"].includes(value)
    ) {
      return "On the Way";
    }

    return "Processing";
  };

  // Get order amount from available database fields
  const getOrderAmount = (order) => {
    return Number(
      order.totalAmount ??
      order.totalPrice ??
      order.amount ??
      0
    );
  };

  // Count order items
  const getItemCount = (items) => {
    if (Array.isArray(items)) {
      return items.reduce(
        (total, item) => total + Number(item.quantity || item.qty || 1),
        0
      );
    }

    if (typeof items === "string" && items.trim()) {
      return items
        .split("\n")
        .filter((item) => item.trim()).length;
    }

    return 0;
  };

  // Format date
  const formatDate = (date) => {
    if (!date) return "Date unavailable";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "Date unavailable";
    }

    return parsedDate.toLocaleDateString("en-BD", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  // Calculate order statistics dynamically
  const orderStats = useMemo(() => {
    return [
      {
        title: "Total Orders",
        value: myOrders.length,
        icon: ShoppingBag,
        color: "bg-blue-100 text-blue-600",
      },
      {
        title: "Processing",
        value: myOrders.filter(
          (order) => getOrderStatus(order.status) === "Processing"
        ).length,
        icon: Clock,
        color: "bg-orange-100 text-orange-600",
      },
      {
        title: "On the Way",
        value: myOrders.filter(
          (order) => getOrderStatus(order.status) === "On the Way"
        ).length,
        icon: Truck,
        color: "bg-purple-100 text-purple-600",
      },
      {
        title: "Delivered",
        value: myOrders.filter(
          (order) => getOrderStatus(order.status) === "Delivered"
        ).length,
        icon: CheckCircle,
        color: "bg-green-100 text-green-600",
      },
    ];
  }, [myOrders]);

  // Search and filter
  const filteredOrders = useMemo(() => {
    return myOrders.filter((order) => {
      const status = getOrderStatus(order.status);

      const orderId = String(
        order.shortOrderId || order.orderId || order._id || ""
      ).toLowerCase();

      const matchesFilter =
        activeFilter === "All" || status === activeFilter;

      const matchesSearch =
        orderId.includes(searchTerm.toLowerCase().trim());

      return matchesFilter && matchesSearch;
    });
  }, [myOrders, activeFilter, searchTerm]);

  // Status badge styles
  const getStatusStyle = (status) => {
    switch (getOrderStatus(status)) {
      case "Delivered":
        return "bg-green-100 text-green-700";

      case "Processing":
        return "bg-blue-100 text-blue-700";

      case "On the Way":
        return "bg-orange-100 text-orange-700";

      case "Cancelled":
        return "bg-red-100 text-red-700";

      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  // Display order identifier
  const getOrderId = (order) => {
    return (
      order.shortOrderId ||
      order.orderId ||
      order._id ||
      "N/A"
    );
  };

  // Display item description
  const getProducts = (order) => {
    if (typeof order.items === "string") {
      return order.items || "No item details";
    }

    if (Array.isArray(order.items)) {
      return order.items
        .map((item) => item.name || item.productName || "Product")
        .join(", ");
    }

    return "No item details";
  };

  if (isLoading) {
    return (
      <div className="flex min-h-64 items-center justify-center">
        <span className="loading loading-spinner loading-lg text-blue-600" />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="rounded-2xl bg-white p-8 text-center shadow-sm">
        <AlertCircle className="mx-auto mb-3 text-red-500" size={40} />
        <h2 className="font-bold text-lg">Unable to load orders</h2>
        <p className="mt-2 text-sm text-gray-500">
          {error?.message || "Something went wrong."}
        </p>
        <button
          onClick={() => refetch()}
          className="btn btn-primary btn-sm mt-4"
        >
          <RefreshCw size={15} /> Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">

      {/* Page heading */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            My Orders
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Track and manage all your grocery orders.
          </p>
        </div>

        <div className="flex items-center gap-2 text-sm text-gray-500">
          <CalendarDays size={18} />
          Order History
        </div>
      </div>

      {/* Dynamic statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {orderStats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="flex items-center gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
            >
              <div
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${stat.color}`}
              >
                <Icon size={25} />
              </div>

              <div>
                <p className="text-sm text-gray-500">
                  {stat.title}
                </p>
                <h2 className="mt-1 text-2xl font-bold text-slate-800">
                  {stat.value}
                </h2>
              </div>
            </div>
          );
        })}
      </div>

      {/* Orders table */}
      <div className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:p-6">

        <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-bold text-slate-800">
              All Orders
            </h2>
            <p className="mt-1 text-xs text-gray-500">
              View your recent shopping activities.
            </p>
          </div>

          {/* Search */}
          <div className="relative w-full sm:max-w-xs">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              placeholder="Search order ID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full rounded-full border border-gray-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-blue-400"
            />
          </div>
        </div>

        {/* Filters */}
        <div className="mb-5 flex gap-2 overflow-x-auto pb-2">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition ${
                activeFilter === filter
                  ? "bg-blue-600 text-white shadow-md"
                  : "bg-slate-100 text-gray-600 hover:bg-blue-50 hover:text-blue-600"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[750px] text-left text-sm">
            <thead className="bg-slate-50 text-slate-700">
              <tr>
                <th className="rounded-l-lg p-4">Order ID</th>
                <th className="p-4">Date</th>
                <th className="p-4">Items</th>
                <th className="p-4">Total Amount</th>
                <th className="p-4">Status</th>
                <th className="rounded-r-lg p-4">Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredOrders.length > 0 ? (
                filteredOrders.map((order) => (
                  <tr
                    key={order._id}
                    className="border-b border-gray-100 transition hover:bg-slate-50"
                  >
                    <td className="p-4 font-semibold text-slate-800">
                      {getOrderId(order)}
                    </td>

                    <td className="whitespace-nowrap p-4 text-gray-600">
                      {formatDate(order.createdAt)}
                    </td>

                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <Package size={17} className="shrink-0 text-green-600" />

                        <div>
                          <p className="font-medium text-slate-700">
                            {getItemCount(order.items)} Items
                          </p>
                          <p className="max-w-48 truncate text-xs text-gray-400">
                            {getProducts(order)}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="whitespace-nowrap p-4 font-semibold text-slate-800">
                      ৳ {getOrderAmount(order).toLocaleString("en-BD")}
                    </td>

                    <td className="p-4">
                      <span
                        className={`whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold ${getStatusStyle(order.status)}`}
                      >
                        {getOrderStatus(order.status)}
                      </span>
                    </td>

                    <td className="p-4">
                      <button
                        type="button"
                        onClick={() => setSelectedOrder(order)}
                        className="flex items-center gap-1 rounded-lg bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-600 transition hover:bg-blue-600 hover:text-white"
                      >
                        <Eye size={15} />
                        View
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="py-12 text-center">
                    <ShoppingBag
                      size={40}
                      className="mx-auto mb-3 text-gray-300"
                    />
                    <p className="font-semibold text-gray-600">
                      No orders found!
                    </p>
                    <p className="mt-1 text-sm text-gray-400">
                      Try another search or filter.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="mt-5 flex flex-col justify-between gap-2 border-t border-gray-100 pt-4 text-sm text-gray-500 sm:flex-row sm:items-center">
          <p>
            Showing {filteredOrders.length} of {myOrders.length} orders
          </p>

          <p className="font-medium text-blue-600">
            Thank you for shopping with Bazar Bondhu!
          </p>
        </div>
      </div>

      {/* Order details modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">

            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-800">
                Order Details
              </h2>

              <button
                onClick={() => setSelectedOrder(null)}
                className="rounded-full bg-gray-100 p-2 hover:bg-gray-200"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-4 text-sm">
              <div className="flex justify-between gap-3">
                <span className="text-gray-500">Order ID</span>
                <span className="font-semibold">
                  {getOrderId(selectedOrder)}
                </span>
              </div>

              <div className="flex justify-between gap-3">
                <span className="text-gray-500">Date</span>
                <span>{formatDate(selectedOrder.createdAt)}</span>
              </div>

              <div className="flex justify-between gap-3">
                <span className="text-gray-500">Status</span>
                <span className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(selectedOrder.status)}`}>
                  {getOrderStatus(selectedOrder.status)}
                </span>
              </div>

              <div className="flex justify-between gap-3">
                <span className="text-gray-500">Phone</span>
                <span>{selectedOrder.phoneNumber || "N/A"}</span>
              </div>

              <div className="flex justify-between gap-3">
                <span className="text-gray-500">Address</span>
                <span className="max-w-56 text-right">
                  {selectedOrder.address || "N/A"}
                </span>
              </div>

              <div className="flex justify-between gap-3">
                <span className="text-gray-500">Delivery Time</span>
                <span>{selectedOrder.deliveryTime || "N/A"}</span>
              </div>

              <div className="border-t pt-4">
                <h3 className="mb-2 font-semibold text-slate-800">
                  Ordered Items
                </h3>

                <p className="whitespace-pre-line text-gray-600">
                  {getProducts(selectedOrder)}
                </p>
              </div>

              <div className="border-t pt-4">
                <div className="flex justify-between">
                  <span className="font-semibold text-slate-700">
                    Total Amount
                  </span>
                  <span className="text-lg font-bold text-green-600">
                    ৳ {getOrderAmount(selectedOrder).toLocaleString("en-BD")}
                  </span>
                </div>
              </div>
            </div>

            <button
              onClick={() => setSelectedOrder(null)}
              className="btn btn-primary mt-6 w-full"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyOrders;
