
// import React from "react";
import {
  Users,
  ShoppingBag,
  DollarSign,
  Truck,
  ArrowUpRight,
  Clock,
  CheckCircle,
  Package,
  TrendingUp,
} from "lucide-react";

import useAllUsers from "../../../../Hooks/CustomHooks/UseAllUsers/useAllUsers";
import useAllOrders from "../../../../Hooks/CustomHooks/UseOrder/useAllOrders";
import useDeliveryman from "../../../../Hooks/CustomHooks/UseDeliveryman/useDeliveryman";
import { NavLink } from "react-router-dom";

const AdminHome = () => {
  // Fetch dashboard data
  const {
    users = [],
    isLoading: usersLoading,
    isError: usersError,
  } = useAllUsers();

  const {
    allOrders = [],
    isLoading: ordersLoading,
    isError: ordersError,
  } = useAllOrders();

  const {
    deliverymen = [],
    isLoading: deliverymenLoading,
    isError: deliverymenError,
  } = useDeliveryman();

  // Loading state
  const isLoading =
    usersLoading || ordersLoading || deliverymenLoading;

  // Error state
  const hasError =
    usersError || ordersError || deliverymenError;

  // Safe array handling
  const safeUsers = Array.isArray(users) ? users : [];
  const safeOrders = Array.isArray(allOrders) ? allOrders : [];
  const safeDeliverymen = Array.isArray(deliverymen)
    ? deliverymen
    : [];

  // Normalize order status
  const getStatus = (status) =>
    String(status || "").trim().toLowerCase();

  // Dynamic order statistics
  const pendingOrders = safeOrders.filter(
    (order) => getStatus(order.status) === "pending"
  ).length;

  const processingOrders = safeOrders.filter(
    (order) => getStatus(order.status) === "processing"
  ).length;

  const deliveredOrders = safeOrders.filter(
    (order) => getStatus(order.status) === "delivered"
  ).length;

  // Dynamic revenue
  // Assumes amount represents the actual order revenue.
  const totalRevenue = safeOrders
    .filter(
      (order) => getStatus(order.status) === "delivered"
    )
    .reduce(
      (total, order) => total + (Number(order.amount) || 0),
      0
    );

  // Latest five orders
  const recentOrders = [...safeOrders]
    .sort(
      (a, b) =>
        new Date(b.createdAt || 0).getTime() -
        new Date(a.createdAt || 0).getTime()
    )
    .slice(0, 5);

  // Format currency
  const formatCurrency = (amount) =>
    `৳${Number(amount || 0).toLocaleString("en-BD")}`;

  // Format date
  const formatDate = (date) => {
    if (!date) return "N/A";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return "N/A";

    return parsedDate.toLocaleDateString("en-BD", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  // Order status styles
  const statusStyle = {
    pending: "bg-yellow-100 text-yellow-700",
    processing: "bg-blue-100 text-blue-700",
    delivered: "bg-green-100 text-green-700",
    cancelled: "bg-red-100 text-red-700",
    assigned: "bg-purple-100 text-purple-700",
  };

  // Dashboard statistics
  const stats = [
    {
      title: "Total Users",
      value: safeUsers.length,
      icon: Users,
      color: "text-blue-600",
      bg: "bg-blue-100",
    },
    {
      title: "Total Orders",
      value: safeOrders.length,
      icon: ShoppingBag,
      color: "text-green-600",
      bg: "bg-green-100",
    },
    {
      title: "Total Revenue",
      value: formatCurrency(totalRevenue),
      icon: DollarSign,
      color: "text-purple-600",
      bg: "bg-purple-100",
    },
    {
      title: "Delivery Men",
      value: safeDeliverymen.length,
      icon: Truck,
      color: "text-orange-600",
      bg: "bg-orange-100",
    },
  ];

  // Loading UI
  if (isLoading) {
    return (
      <div className="flex min-h-[300px] items-center justify-center">
        <span className="loading loading-spinner loading-lg text-green-600"></span>
        <p className="ml-3 text-gray-600">
          Loading dashboard data...
        </p>
      </div>
    );
  }

  // Error UI
  if (hasError) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-center">
        <h2 className="font-bold text-red-700">
          Failed to load dashboard data
        </h2>
        <p className="mt-2 text-sm text-red-600">
          Please check your API connection and try again.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">

      {/* Page heading */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Admin Dashboard
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Welcome back! Here is your Bazar Bondhu overview.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div className={`rounded-lg p-3 ${item.bg}`}>
                  <Icon className={`h-6 w-6 ${item.color}`} />
                </div>

                <TrendingUp
                  size={18}
                  className="text-gray-400"
                />
              </div>

              <h2 className="mt-4 text-sm text-gray-500">
                {item.title}
              </h2>

              <p className="mt-1 text-2xl font-bold text-gray-800">
                {item.value}
              </p>
            </div>
          );
        })}
      </div>

      {/* Order overview */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">

        {/* Recent orders */}
        <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm lg:col-span-2">

          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-gray-800">
                Recent Orders
              </h2>
              <p className="text-sm text-gray-500">
                Latest five customer orders
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                window.location.href = "/dashboard/admin/manage-orders";
              }}
              className="flex items-center gap-1 text-sm font-semibold text-green-600 hover:text-green-700"
            >
              View All
              <ArrowUpRight size={16} />
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-left text-sm">

              <thead>
                <tr className="border-b text-gray-500">
                  <th className="px-3 py-3">Order ID</th>
                  <th className="px-3 py-3">Customer</th>
                  <th className="px-3 py-3">Amount</th>
                  <th className="px-3 py-3">Date</th>
                  <th className="px-3 py-3">Status</th>
                </tr>
              </thead>

              <tbody>
                {recentOrders.length > 0 ? (
                  recentOrders.map((order) => {
                    const status = getStatus(order.status);

                    return (
                      <tr
                        key={order._id || order.orderId}
                        className="border-b last:border-0 hover:bg-gray-50"
                      >
                        <td className="px-3 py-4 font-semibold text-gray-700">
                          {order.orderId || order.shortOrderId || "N/A"}
                        </td>

                        <td className="px-3 py-4 text-gray-600">
                          {order.phoneNumber || order.customerPhone || "N/A"}
                        </td>

                        <td className="px-3 py-4 font-medium text-gray-700">
                          {order.amount != null
                            ? formatCurrency(order.amount)
                            : "N/A"}
                        </td>

                        <td className="px-3 py-4 text-gray-600">
                          {formatDate(order.createdAt)}
                        </td>

                        <td className="px-3 py-4">
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-semibold ${
                              statusStyle[status] ||
                              "bg-gray-100 text-gray-700"
                            }`}
                          >
                            {order.status || "N/A"}
                          </span>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td
                      colSpan="5"
                      className="py-10 text-center text-gray-500"
                    >
                      No orders available.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Dynamic order overview */}
        <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">

          <h2 className="text-lg font-bold text-gray-800">
            Order Overview
          </h2>

          <p className="mb-5 text-sm text-gray-500">
            Current order status
          </p>

          <div className="space-y-5">

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Clock className="text-yellow-500" size={21} />
                <span className="text-sm text-gray-600">
                  Pending
                </span>
              </div>

              <span className="font-bold text-gray-800">
                {pendingOrders}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Package className="text-blue-500" size={21} />
                <span className="text-sm text-gray-600">
                  Processing
                </span>
              </div>

              <span className="font-bold text-gray-800">
                {processingOrders}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <CheckCircle className="text-green-500" size={21} />
                <span className="text-sm text-gray-600">
                  Delivered
                </span>
              </div>

              <span className="font-bold text-gray-800">
                {deliveredOrders}
              </span>
            </div>

          </div>

          <div className="mt-6 rounded-lg bg-green-50 p-4">
            <p className="text-sm font-semibold text-green-700">
              Keep up the good work!
            </p>

            <p className="mt-1 text-xs text-green-600">
              Monitor your orders and deliveries regularly.
            </p>
          </div>
        </div>
      </div>

      {/* Quick actions */}
      <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">

        <h2 className="mb-4 text-lg font-bold text-gray-800">
          Quick Actions
        </h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">

          <NavLink
            type="button"
            to={'/dashboard/admin/manageProducts'}
            className="rounded-lg border border-gray-200 p-4 text-left transition hover:border-green-500 hover:bg-green-50"
          >
            <Package className="mb-3 text-green-600" size={25} />

            <h3 className="font-semibold text-gray-800">
              Manage Products
            </h3>

            <p className="mt-1 text-xs text-gray-500">
              Add or update products
            </p>
          </NavLink>

          <NavLink
            type="button"
            to={'/dashboard/admin/manageUsers'}
            className="rounded-lg border border-gray-200 p-4 text-left transition hover:border-green-500 hover:bg-green-50"
          >
            <Users className="mb-3 text-green-600" size={25} />

            <h3 className="font-semibold text-gray-800">
              Manage Users
            </h3>

            <p className="mt-1 text-xs text-gray-500">
              View registered customers
            </p>
          </NavLink>

          <NavLink
            type="button"
            to={'/dashboard/admin/manageDelivery'}
            className="rounded-lg border border-gray-200 p-4 text-left transition hover:border-green-500 hover:bg-green-50"
          >
            <Truck className="mb-3 text-green-600" size={25} />

            <h3 className="font-semibold text-gray-800">
              Manage Delivery
            </h3>

            <p className="mt-1 text-xs text-gray-500">
              Manage delivery personnel
            </p>
          </NavLink>

        </div>
      </div>

    </div>
  );
};

export default AdminHome;
