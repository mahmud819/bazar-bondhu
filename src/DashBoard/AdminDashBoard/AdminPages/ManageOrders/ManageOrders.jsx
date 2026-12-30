import { useState } from "react";
import { Search, Truck, Package, ShoppingBag } from "lucide-react";
import useAllOrders from "../../../../Hooks/CustomHooks/UseOrder/useAllOrders";
import useAxiosSecure from "../../../../Hooks/CustomHooks/UseAxiosSecure/useAxiosSecure";
import useDeliveryman from "../../../../Hooks/CustomHooks/UseDeliveryman/useDeliveryman";
// import useAxiosSecure from "../../../../Hooks/UseAxiosSecure/useAxiosSecure";

const ManageOrders = () => {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [updatingId, setUpdatingId] = useState(null);
  const [selectedOrder, setSelectedOrder] = useState(null);

  const axiosSecure = useAxiosSecure();

  const {
    refetch,
    isError,
    error,
    isLoading,
    isFetching,
    allOrders = [],
  } = useAllOrders();

  const { deliverymen = [] } = useDeliveryman();

  // console.log("allorders", allOrders);
  // const orders = Array.isArray(allOrders) ? allOrders : [];

  // Search and filter orders
  // const filteredOrders = orders.filter((order) => {
  //   const searchText = search.toLowerCase().trim();

  //   const matchesSearch = [
  //     order?.shortOrderId,
  //     order?.orderId,
  //     order?.customer,
  //     order?.customerName,
  //     order?.phoneNumber,
  //   ].some((value) =>
  //     String(value ?? "")
  //       .toLowerCase()
  //       .includes(searchText),
  //   );

  //   const matchesFilter = filter === "All" || order?.status === filter;

  //   return matchesSearch && matchesFilter;
  // });

  const displayValue = (value, fallback = "N/A") => {
    if (value === null || value === undefined || value === "") {
      return fallback;
    }

    if (typeof value === "string" || typeof value === "number") {
      return value;
    }

    if (typeof value === "object") {
      if (Array.isArray(value)) {
        return value.length > 0 ? value.join(", ") : fallback;
      }

      return (
        value.name ||
        value.customerName ||
        value.phone ||
        value.formatted ||
        fallback
      );
    }

    return fallback;
  };

  const filteredOrders = allOrders.filter((order) => {
    const searchText = search.toLowerCase().trim();

    const matchesSearch = [
      order?.shortOrderId,
      order?.orderId,
      order?.phoneNumber,
      order?.items,
    ].some((value) =>
      String(value ?? "")
        .toLowerCase()
        .includes(searchText),
    );

    const matchesFilter =
      filter === "All" || order?.status?.toLowerCase() === filter.toLowerCase();

    return matchesSearch && matchesFilter;
  });

  // const statuses = [
  //   "pending",
  //   "processing",
  //   "on the way",
  //   "delivered",
  //   "cancelled",
  // ];

  const statusStyle = {
    pending: "bg-orange-100 text-orange-700",
    processing: "bg-blue-100 text-blue-700",
    "on the way": "bg-purple-100 text-purple-700",
    delivered: "bg-green-100 text-green-700",
    cancelled: "bg-red-100 text-red-700",
  };

  // Update order status in MongoDB
  const handleAssignedDeliveryman = async (orderId, deliverymanId) => {
    try {
      setUpdatingId(orderId);

      const selectedDeliveryman = deliverymen.find(
        (man) => man._id === deliverymanId,
      );

      if (!selectedDeliveryman) {
        alert("Please select an active deliveryman.");
        return;
      }

      const deliverymanInfo = {
        deliverymanId: selectedDeliveryman._id,
        name: selectedDeliveryman.name,
        phone: selectedDeliveryman.phone,
        email: selectedDeliveryman.email,
        status: selectedDeliveryman.status,
      };

      const response = await axiosSecure.patch(
        `/commonOrders/assign-deliveryman/${orderId}`,
        deliverymanInfo,
      );

      if (response.data.modifiedCount > 0 || response.data.matchedCount > 0) {
        await refetch();
        alert("Deliveryman assigned successfully!");
      }
    } catch (error) {
      console.error("Deliveryman assignment error:", error);
      alert("Failed to assign deliveryman.");
    } finally {
      setUpdatingId(null);
    }
  };

  const activeDeliverymen = deliverymen.filter(
    (man) => man.status?.toLowerCase() === "active",
  );

  if (isLoading) {
    return <p className="p-5">Loading orders...</p>;
  }

  if (isError) {
    return (
      <p className="p-5 text-red-600">
        Error: {error?.message || "Something went wrong"}
      </p>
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
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Manage Orders</h1>
        <p className="mt-1 text-sm text-gray-500">
          Manage and monitor all customer orders
        </p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {[
          {
            title: "Total Orders",
            value: allOrders.length,
            icon: ShoppingBag,
          },
          {
            title: "Pending Orders",
            value: allOrders.filter((o) => o?.status === "pending").length,
            icon: Package,
          },
          {
            title: "Delivered",
            value: allOrders.filter((o) => o?.status === "delivered").length,
            icon: Truck,
          },
        ].map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="flex items-center gap-4 rounded-2xl border bg-white p-5 shadow-sm"
            >
              <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                <Icon size={25} />
              </div>

              <div>
                <p className="text-sm text-gray-500">{item.title}</p>
                <h2 className="text-2xl font-bold text-slate-800">
                  {item.value}
                </h2>
              </div>
            </div>
          );
        })}
      </div>

      {/* Orders Table */}
      <div className="rounded-2xl border bg-white p-4 shadow-sm sm:p-6">
        <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-800">All Orders</h2>

            {isFetching && (
              <p className="text-xs text-blue-500">Updating orders...</p>
            )}
          </div>

          {/* Search */}
          <div className="relative w-full sm:max-w-xs">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              size={18}
            />

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search order or customer..."
              className="w-full rounded-xl border bg-slate-50 py-3 pl-10 pr-4 text-sm outline-none focus:border-blue-400"
            />
          </div>
        </div>

        {/* Status Filter */}
        <div className="mb-5 flex gap-2 overflow-x-auto pb-2">
          {[
            "All",
            "Pending",
            "Processing",
            "On the Way",
            "Delivered",
            "Cancelled",
          ].map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium ${
                filter === status
                  ? "bg-blue-600 text-white"
                  : "bg-slate-100 text-gray-600 hover:bg-blue-50"
              }`}
            >
              {status}
            </button>
          ))}
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-212.5 text-left text-sm">
            <thead className="bg-slate-50 text-slate-700">
              <tr>
                <th className="p-4">Order ID</th>
                <th className="p-4">Customer Phone</th>
                <th className="p-4">Address</th>
                <th className="p-4">Order Details</th>
                <th className="p-4">Status</th>
                <th className="p-4">Deliveryman</th>
                <th className="p-4">Assign Deliveryman</th>
              </tr>
            </thead>

            {/* <tbody>
              {filteredOrders.map((order) => (
                <tr
                  key={order._id}
                  className="border-b border-gray-100 hover:bg-slate-50"
                >
                  <td className="p-4 font-semibold">
                    {order?.shortOrderId || order?.orderId || "N/A"}
                  </td>

                  <td className="p-4">
                    {typeof order?.customer === "string"
                      ? order.customer
                      : order?.customer?.name || order?.customerName || "N/A"}
                  </td>

                  <td className="p-4">
                    {typeof order?.date === "string"
                      ? order.date
                      : order?.date?.formatted || "N/A"}
                  </td>

                  <td className="p-4 font-semibold">৳{order?.amount ?? 0}</td>

                  <td className="p-4">
                    <span
                      className={`whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold ${
                        statusStyle[order?.status] ||
                        "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {order?.status || "Pending"}
                    </span>
                  </td>

                  <td className="p-4">
                    {typeof order?.deliveryman === "string"
                      ? order.deliveryman
                      : order?.deliveryman?.name || "Not Assigned"}
                  </td>

                  <td className="p-4">
                    <select
                      value={order?.status || "Pending"}
                      disabled={updatingId === order._id}
                      onChange={(e) => handleAssignedDeliveryman(order._id, e.target.value)}
                      className="rounded-lg border px-2 py-2 text-xs outline-none disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {[
                        "Pending",
                        "Processing",
                        "On the Way",
                        "Delivered",
                        "Cancelled",
                      ].map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>

                    {updatingId === order._id && (
                      <span className="ml-2 text-xs text-blue-500">
                        Saving...
                      </span>
                    )}
                  </td>
                </tr>
              ))}

              {filteredOrders.length === 0 && (
                <tr>
                  <td colSpan="7" className="py-10 text-center text-gray-500">
                    No orders found.
                  </td>
                </tr>
              )}
            </tbody> */}

            <tbody>
              {filteredOrders.map((order) => (
                <tr
                  key={order._id}
                  className="border-b border-gray-100 hover:bg-slate-50"
                >
                  <td className="p-4 font-semibold">
                    <div className="flex flex-col py-2">
                      <div>
                        {displayValue(order?.shortOrderId || order?.orderId)}
                      </div>
                      {displayValue(order?.orderId || order?.orderId)}
                    </div>
                  </td>

                  <td className="p-4">
                    {displayValue(
                      order?.customerName ||
                        order?.customer ||
                        order?.phoneNumber,
                    )}
                  </td>

                  <td className="whitespace-nowrap p-4">
                    {displayValue(order?.address)}
                  </td>

                  <td className="p-4 font-semibold">
                    {/* ৳{displayValue(order?.amount, "0")} */}
                    <button
                      onClick={() => setSelectedOrder(order)}
                      className="rounded-lg py-2 px-1 bg-blue-200 hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                    >
                      Details
                    </button>
                  </td>

                  <td className="p-4">
                    <span
                      className={`whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold ${
                        statusStyle[order?.status] ||
                        "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {displayValue(order?.status, "Pending")}
                    </span>
                  </td>

                  {/* <td className="p-4">
                    {displayValue(order?.deliveryman, "Not Assigned")}
                  </td> */}
                  <td className="p-4">
                    <div className="flex flex-col">
                      <span className="font-medium text-gray-800">
                        {order?.deliveryman?.name || "Not Assigned"}
                      </span>

                      {order?.deliveryman?.phone && (
                        <span className="text-sm text-green-800">
                          {order.deliveryman.phone}
                        </span>
                      )}
                    </div>
                  </td>

                  {/* <td className="p-4">
                    <select
                      value={order?.status || "Pending"}
                      disabled={updatingId === order._id}
                      onChange={(e) => handleAssignedDeliveryman(order._id, e.target.value)}
                      className="rounded-lg border px-2 py-2 text-xs"
                    >
                      {deliverymen.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                  </td> */}
                  <td className="p-4">
                    <select
                      value={order?.deliverymanId || ""}
                      disabled={updatingId === order._id}
                      onChange={(e) =>
                        handleAssignedDeliveryman(order._id, e.target.value)
                      }
                      className="rounded-lg border border-orange-300 px-3 py-2 text-xs outline-none focus:border-blue-500"
                    >
                      <option value="">Assign Deliveryman</option>

                      {activeDeliverymen.map((man) => (
                        <option key={man._id} value={man._id}>
                          {man.name} - Active
                        </option>
                      ))}
                    </select>

                    {updatingId === order._id && (
                      <p className="mt-1 text-xs text-blue-500">Assigning...</p>
                    )}
                  </td>
                </tr>
              ))}

              {filteredOrders.length === 0 && (
                <tr>
                  <td colSpan="7" className="py-10 text-center text-gray-500">
                    No orders found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <p className="mt-4 text-sm text-gray-500">
          Showing {filteredOrders.length} of {allOrders.length} orders
        </p>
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
                  Deliveryman Assigned date: {formatDateTime(selectedOrder?.assignedAt)}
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

export default ManageOrders;
