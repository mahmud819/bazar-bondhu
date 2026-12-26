
import React, { useEffect, useState } from "react";
import {
  Search,
  Bike,
  Phone,
  Plus,
  X,
  Trash2,
  Ban,
  CheckCircle,
  MapPin,
  Mail,
  Users
} from "lucide-react";
import useAuth from "../../../../Hooks/CustomHooks/UseAuth/useAuth";
import Swal from "sweetalert2";
import useAxiosPublic from "../../../../Hooks/CustomHooks/UseAxiosPublic/useAxiosPublic";
import useAxiosSecure from "../../../../Hooks/CustomHooks/UseAxiosSecure/useAxiosSecure";

const API_URL = "http://localhost:5000";

const ManageDeliverymen = () => {
  const [deliverymen, setDeliverymen] = useState([]);
  const [search, setSearch] = useState("");

  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
    terms: false,
    address: ""
  });

   const { createUser,userProfileUpdate } = useAuth();

  // Fetch all deliverymen
  const fetchDeliverymen = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(`${API_URL}/deliverymen`);

      if (!response.ok) {
        throw new Error("Failed to fetch deliverymen");
      }

      const data = await response.json();
      setDeliverymen(data);

    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDeliverymen();
  }, []);

  // Form input handler
  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Add deliveryman
  const handleAddDeliveryman = async (e) => {
    e.preventDefault();

    console.log('from handle add deliveryman', formData.email);

    createUser(formData.email, formData.password)
          .then((res) => {
            console.log(res)
              Swal.fire({
                position: "top-end",
                icon: "success",
                title: "Account Create for Deliveryman is Completed",
                showConfirmButton: false,
                timer: 1500,
              });
              userProfileUpdate(formData.name,formData.phone)
              .then(()=>{
                console.log('user profile updated successful')
              })
              .catch(err=>{
                console.log(err);
                // setMessage(err?.message);
              })
    
              // User information send to database
              useAxiosSecure.post('/users',formData)
              .then(res=>{
                console.log(res.data)
              })
              .catch(error=>{
                console.log(error)
              })
    
              // form data reset
              setFormData({
                name: "",
                phone: "",
                email: "",
                password: "",
                terms: false,
              });
              //  navigate('/signIn');
            
            console.log(res);
          })
          .catch((err) => {
            console.log(err, err?.message);
            // setMessage(err.message);
          });

    // try {
    //   setSubmitting(true);
    //   setError("");

    //   const response = await fetch(`${API_URL}/deliverymen`, {
    //     method: "POST",
    //     headers: {
    //       "Content-Type": "application/json"
    //     },
    //     body: JSON.stringify(formData)
    //   });

    //   const data = await response.json();

    //   if (!response.ok) {
    //     throw new Error(data.message || "Failed to add deliveryman");
    //   }

    //   setDeliverymen(prev => [
    //     data.deliveryman,
    //     ...prev
    //   ]);

    //   setFormData({
    //     name: "",
    //     phone: "",
    //     email: "",
    //     address: ""
    //   });

    //   setShowModal(false);

    // } catch (error) {
    //   setError(error.message);
    // } finally {
    //   setSubmitting(false);
    // }
  };



  // Change availability
  const changeAvailability = async (id, availability) => {
    try {
      const response = await fetch(
        `${API_URL}/deliverymen/availability/${id}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ availability })
        }
      );

      if (!response.ok) {
        throw new Error("Failed to update availability");
      }

      setDeliverymen(prev =>
        prev.map(d =>
          d._id === id
            ? { ...d, availability }
            : d
        )
      );

    } catch (error) {
      alert(error.message);
    }
  };

  // Block / Activate deliveryman
  const changeAccountStatus = async (id, accountStatus) => {
    try {
      const response = await fetch(
        `${API_URL}/deliverymen/account-status/${id}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ accountStatus })
        }
      );

      if (!response.ok) {
        throw new Error("Failed to update account status");
      }

      setDeliverymen(prev =>
        prev.map(d =>
          d._id === id
            ? { ...d, accountStatus }
            : d
        )
      );

    } catch (error) {
      alert(error.message);
    }
  };

  // Delete deliveryman
  const deleteDeliveryman = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this deliveryman?"
    );

    if (!confirmed) return;

    try {
      const response = await fetch(
        `${API_URL}/deliverymen/${id}`,
        {
          method: "DELETE"
        }
      );

      if (!response.ok) {
        throw new Error("Failed to delete deliveryman");
      }

      setDeliverymen(prev =>
        prev.filter(d => d._id !== id)
      );

    } catch (error) {
      alert(error.message);
    }
  };

  // Search
  const filtered = deliverymen.filter(d =>
    d.name?.toLowerCase().includes(search.toLowerCase()) ||
    d.phone?.includes(search)
  );

  // Statistics
  const total = deliverymen.length;

  const available = deliverymen.filter(
    d => d.availability === "Available"
  ).length;

  const busy = deliverymen.filter(
    d => d.availability === "Busy"
  ).length;

  const blocked = deliverymen.filter(
    d => d.accountStatus === "blocked"
  ).length;

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Manage Deliverymen
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Manage your delivery partners
          </p>
        </div>

        <button
          onClick={() => {
            setError("");
            setShowModal(true);
          }}
          className="flex items-center justify-center gap-2 rounded-xl bg-green-600 px-5 py-3 font-semibold text-white shadow-sm transition hover:bg-green-700"
        >
          <Plus size={19} />
          Add Deliveryman
        </button>

      </div>

      {/* Error */}
      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-600">
          {error}
        </div>
      )}

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

        {[
          {
            title: "Total Deliverymen",
            value: total,
            icon: Users,
            color: "text-blue-600"
          },
          {
            title: "Available",
            value: available,
            icon: CheckCircle,
            color: "text-green-600"
          },
          {
            title: "Busy",
            value: busy,
            icon: Bike,
            color: "text-orange-600"
          },
          {
            title: "Blocked",
            value: blocked,
            icon: Ban,
            color: "text-red-600"
          }
        ].map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-2xl border bg-white p-5 shadow-sm"
            >
              <Icon className={`mb-3 ${item.color}`} size={25} />

              <p className="text-sm text-gray-500">
                {item.title}
              </p>

              <h2 className="text-2xl font-bold text-slate-800">
                {item.value}
              </h2>
            </div>
          );
        })}

      </div>

      {/* Deliverymen Table */}
      <div className="rounded-2xl border bg-white p-5 shadow-sm">

        <div className="relative mb-5 max-w-sm">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search by name or phone..."
            className="w-full rounded-xl border bg-slate-50 py-3 pl-10 pr-4 text-sm outline-none focus:border-green-500"
          />
        </div>

        {loading ? (
          <p className="py-10 text-center text-gray-500">
            Loading deliverymen...
          </p>
        ) : (
          <div className="overflow-x-auto">

            <table className="w-full min-w-[1050px] text-left text-sm">

              <thead className="bg-slate-50 text-slate-600">
                <tr>
                  <th className="p-4">Deliveryman</th>
                  <th className="p-4">Phone</th>
                  <th className="p-4">Deliveries</th>
                  <th className="p-4">Availability</th>
                  <th className="p-4">Account</th>
                  <th className="p-4">Update</th>
                  <th className="p-4">Action</th>
                </tr>
              </thead>

              <tbody>

                {filtered.map(d => (

                  <tr key={d._id} className="border-b hover:bg-slate-50">

                    {/* Name */}
                    <td className="p-4">
                      <p className="font-semibold text-slate-800">
                        {d.name}
                      </p>
                      <p className="text-xs text-gray-400">
                        {d.email || "No email"}
                      </p>
                    </td>

                    {/* Phone */}
                    <td className="p-4">
                      <span className="flex items-center gap-2">
                        <Phone size={15} />
                        {d.phone}
                      </span>
                    </td>

                    {/* Deliveries */}
                    <td className="p-4">
                      {d.deliveries || 0}
                    </td>

                    {/* Availability */}
                    <td className="p-4">
                      <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        d.availability === "Available"
                          ? "bg-green-100 text-green-700"
                          : d.availability === "Busy"
                          ? "bg-orange-100 text-orange-700"
                          : "bg-gray-100 text-gray-600"
                      }`}>
                        {d.availability || "Offline"}
                      </span>
                    </td>

                    {/* Account Status */}
                    <td className="p-4">
                      <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        d.accountStatus === "active"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}>
                        {d.accountStatus || "active"}
                      </span>
                    </td>

                    {/* Update */}
                    <td className="p-4">
                      <select
                        value={d.availability || "Offline"}
                        disabled={d.accountStatus === "blocked"}
                        onChange={e =>
                          changeAvailability(
                            d._id,
                            e.target.value
                          )
                        }
                        className="rounded-lg border p-2 text-xs disabled:cursor-not-allowed disabled:bg-gray-100"
                      >
                        <option value="Available">Available</option>
                        <option value="Busy">Busy</option>
                        <option value="Offline">Offline</option>
                      </select>
                    </td>

                    {/* Actions */}
                    <td className="p-4">
                      <div className="flex items-center gap-2">

                        <button
                          onClick={() =>
                            changeAccountStatus(
                              d._id,
                              d.accountStatus === "blocked"
                                ? "active"
                                : "blocked"
                            )
                          }
                          className={`rounded-lg p-2 text-white ${
                            d.accountStatus === "blocked"
                              ? "bg-green-600 hover:bg-green-700"
                              : "bg-orange-500 hover:bg-orange-600"
                          }`}
                          title={
                            d.accountStatus === "blocked"
                              ? "Activate"
                              : "Block"
                          }
                        >
                          {d.accountStatus === "blocked"
                            ? <CheckCircle size={17} />
                            : <Ban size={17} />
                          }
                        </button>

                        <button
                          onClick={() => deleteDeliveryman(d._id)}
                          className="rounded-lg bg-red-100 p-2 text-red-600 hover:bg-red-200"
                          title="Delete"
                        >
                          <Trash2 size={17} />
                        </button>

                      </div>
                    </td>

                  </tr>

                ))}

                {filtered.length === 0 && (
                  <tr>
                    <td
                      colSpan="7"
                      className="py-10 text-center text-gray-500"
                    >
                      No deliverymen found.
                    </td>
                  </tr>
                )}

              </tbody>
            </table>

          </div>
        )}

      </div>

      {/* Add Deliveryman Modal */}
      {showModal && (

        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">

          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">

            {/* Modal Header */}
            <div className="mb-6 flex items-center justify-between">

              <div>
                <h2 className="text-xl font-bold text-slate-800">
                  Add New Deliveryman
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  Enter deliveryman information
                </p>
              </div>

              <button
                onClick={() => setShowModal(false)}
                className="rounded-full bg-gray-100 p-2 hover:bg-gray-200"
              >
                <X size={20} />
              </button>

            </div>

            {/* Form */}
            <form
              onSubmit={handleAddDeliveryman}
              className="space-y-4"
            >

              <div>
                <label className="mb-1 block text-sm font-medium">
                  Full Name *
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Enter full name"
                  required
                  className="w-full rounded-xl border p-3 outline-none focus:border-green-500"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium">
                  Phone Number *
                </label>

                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="01XXXXXXXXX"
                  required
                  className="w-full rounded-xl border p-3 outline-none focus:border-green-500"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium">
                  Email Address
                </label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="example@gmail.com"
                  className="w-full rounded-xl border p-3 outline-none focus:border-green-500"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium">
                  Address
                </label>

                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  placeholder="Enter deliveryman address"
                  rows="3"
                  className="w-full rounded-xl border p-3 outline-none focus:border-green-500"
                />
              </div>

              <div className="flex justify-end gap-3 pt-3">

                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="rounded-xl border px-5 py-3 font-medium text-gray-600 hover:bg-gray-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={submitting}
                  className="flex items-center gap-2 rounded-xl bg-green-600 px-5 py-3 font-semibold text-white hover:bg-green-700 disabled:opacity-60"
                >
                  <Plus size={18} />
                  {submitting ? "Adding..." : "Add Deliveryman"}
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

    </div>
  );
};

export default ManageDeliverymen;
