
// import React, { useState } from "react";
// import { Settings, Bell, Globe, Save } from "lucide-react";

// const AdminSettings = () => {
//   const [settings, setSettings] = useState({
//     storeName: "Bazar Bondhu",
//     email: "support@bazarbondhu.com",
//     phone: "01712345678",
//     notifications: true,
//     maintenance: false,
//   });

//   const handleChange = (e) => {
//     const { name, value, type, checked } = e.target;
//     setSettings(prev => ({
//       ...prev,
//       [name]: type === "checkbox" ? checked : value,
//     }));
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log("Settings:", settings);
//     // Connect settings API here
//   };

//   return (
//     <div className="space-y-6">
//       <div>
//         <h1 className="text-2xl font-bold text-slate-800">Admin Settings</h1>
//         <p className="mt-1 text-sm text-gray-500">Manage your marketplace settings</p>
//       </div>

//       <form onSubmit={handleSubmit} className="space-y-5">
//         <div className="rounded-2xl border bg-white p-6 shadow-sm">
//           <h2 className="mb-5 flex items-center gap-2 text-lg font-bold">
//             <Globe className="text-blue-600" /> General Settings
//           </h2>

//           <div className="space-y-4">
//             <div>
//               <label className="mb-2 block text-sm font-semibold">Store Name</label>
//               <input name="storeName" value={settings.storeName} onChange={handleChange}
//                 className="w-full rounded-xl border p-3 text-sm outline-none focus:border-blue-400" />
//             </div>

//             <div>
//               <label className="mb-2 block text-sm font-semibold">Support Email</label>
//               <input type="email" name="email" value={settings.email} onChange={handleChange}
//                 className="w-full rounded-xl border p-3 text-sm outline-none focus:border-blue-400" />
//             </div>

//             <div>
//               <label className="mb-2 block text-sm font-semibold">Support Phone</label>
//               <input name="phone" value={settings.phone} onChange={handleChange}
//                 className="w-full rounded-xl border p-3 text-sm outline-none focus:border-blue-400" />
//             </div>
//           </div>
//         </div>

//         <div className="rounded-2xl border bg-white p-6 shadow-sm">
//           <h2 className="mb-5 flex items-center gap-2 text-lg font-bold">
//             <Bell className="text-blue-600" /> Preferences
//           </h2>

//           <div className="space-y-5">
//             <label className="flex items-center justify-between gap-3">
//               <span className="text-sm font-medium">Enable Notifications</span>
//               <input type="checkbox" name="notifications"
//                 checked={settings.notifications} onChange={handleChange}
//                 className="h-5 w-5 accent-blue-600" />
//             </label>

//             <label className="flex items-center justify-between gap-3">
//               <span className="text-sm font-medium">Maintenance Mode</span>
//               <input type="checkbox" name="maintenance"
//                 checked={settings.maintenance} onChange={handleChange}
//                 className="h-5 w-5 accent-blue-600" />
//             </label>
//           </div>
//         </div>

//         <button className="flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700">
//           <Save size={18} /> Save Settings
//         </button>
//       </form>
//     </div>
//   );
// };

// export default AdminSettings;




import React, { useEffect, useState } from "react";
import {
  Settings,
  Bell,
  Globe,
  Save,
  LoaderCircle,
  CheckCircle,
  AlertCircle,
} from "lucide-react";

import useAxiosSecure from "../../../../Hooks/CustomHooks/UseAxiosSecure/useAxiosSecure";

const AdminSettings = () => {
  const axiosSecure = useAxiosSecure();

  // Settings state
  const [settings, setSettings] = useState({
    storeName: "",
    email: "",
    phone: "",
    notifications: true,
    maintenance: false,
  });

  // Loading and saving states
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Message states
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  // Load settings from backend
  useEffect(() => {
    let isMounted = true;

    const fetchSettings = async () => {
      try {
        setLoading(true);
        setErrorMessage("");

        const response = await axiosSecure.get("/admin/settings");

        if (isMounted) {
          setSettings({
            storeName: response.data.storeName || "",
            email: response.data.email || "",
            phone: response.data.phone || "",
            notifications: response.data.notifications ?? true,
            maintenance: response.data.maintenance ?? false,
          });
        }
      } catch (error) {
        console.error("Settings loading error:", error);

        if (isMounted) {
          setErrorMessage(
            error.response?.data?.message ||
            "Failed to load settings. Please try again."
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchSettings();

    return () => {
      isMounted = false;
    };
  }, [axiosSecure]);

  // Handle input and checkbox changes
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setSettings((previousSettings) => ({
      ...previousSettings,
      [name]: type === "checkbox" ? checked : value,
    }));

    setSuccessMessage("");
    setErrorMessage("");
  };

  // Save settings to MongoDB
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setSuccessMessage("");
      setErrorMessage("");

      const response = await axiosSecure.put(
        "/admin/settings",
        settings
      );

      if (response.data.success) {
        setSettings({
          ...response.data.settings,
        });

        setSuccessMessage(
          response.data.message || "Settings saved successfully!"
        );
      }
    } catch (error) {
      console.error("Settings saving error:", error);

      setErrorMessage(
        error.response?.data?.message ||
        "Failed to save settings. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  // Loading UI
  if (loading) {
    return (
      <div className="flex min-h-[300px] items-center justify-center">
        <LoaderCircle className="animate-spin text-blue-600" size={35} />
        <span className="ml-3 text-gray-600">
          Loading settings...
        </span>
      </div>
    );
  }

  return (
    <div className="space-y-6">

      {/* Page Header */}
      <div>
        <h1 className="flex items-center gap-2 text-2xl font-bold text-slate-800">
          <Settings size={25} />
          Admin Settings
        </h1>

        <p className="mt-1 text-sm text-gray-500">
          Manage your Bazar Bondhu marketplace settings.
        </p>
      </div>

      {/* Success Message */}
      {successMessage && (
        <div className="flex items-center gap-2 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700">
          <CheckCircle size={20} />
          {successMessage}
        </div>
      )}

      {/* Error Message */}
      {errorMessage && (
        <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          <AlertCircle size={20} />
          {errorMessage}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">

        {/* General Settings */}
        <div className="rounded-2xl border bg-white p-6 shadow-sm">

          <h2 className="mb-5 flex items-center gap-2 text-lg font-bold text-slate-800">
            <Globe className="text-blue-600" />
            General Settings
          </h2>

          <div className="space-y-4">

            {/* Store Name */}
            <div>
              <label className="mb-2 block text-sm font-semibold">
                Store Name
              </label>

              <input
                type="text"
                name="storeName"
                value={settings.storeName}
                onChange={handleChange}
                required
                placeholder="Enter store name"
                className="w-full rounded-xl border p-3 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            {/* Support Email */}
            <div>
              <label className="mb-2 block text-sm font-semibold">
                Support Email
              </label>

              <input
                type="email"
                name="email"
                value={settings.email}
                onChange={handleChange}
                required
                placeholder="Enter support email"
                className="w-full rounded-xl border p-3 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            {/* Support Phone */}
            <div>
              <label className="mb-2 block text-sm font-semibold">
                Support Phone
              </label>

              <input
                type="tel"
                name="phone"
                value={settings.phone}
                onChange={handleChange}
                required
                placeholder="Enter support phone"
                className="w-full rounded-xl border p-3 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
              />
            </div>

          </div>
        </div>

        {/* Preferences */}
        <div className="rounded-2xl border bg-white p-6 shadow-sm">

          <h2 className="mb-5 flex items-center gap-2 text-lg font-bold text-slate-800">
            <Bell className="text-blue-600" />
            Preferences
          </h2>

          <div className="space-y-5">

            {/* Notifications */}
            <label className="flex cursor-pointer items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-slate-700">
                  Enable Notifications
                </p>

                <p className="text-xs text-gray-500">
                  Enable or disable marketplace notifications.
                </p>
              </div>

              <input
                type="checkbox"
                name="notifications"
                checked={settings.notifications}
                onChange={handleChange}
                className="h-5 w-5 accent-blue-600"
              />
            </label>

            <div className="border-t" />

            {/* Maintenance Mode */}
            <label className="flex cursor-pointer items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-slate-700">
                  Maintenance Mode
                </p>

                <p className="text-xs text-gray-500">
                  Enable or disable marketplace maintenance mode.
                </p>
              </div>

              <input
                type="checkbox"
                name="maintenance"
                checked={settings.maintenance}
                onChange={handleChange}
                className="h-5 w-5 accent-blue-600"
              />
            </label>

          </div>
        </div>

        {/* Save Button */}
        <button
          type="submit"
          disabled={saving}
          className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {saving ? (
            <>
              <LoaderCircle size={18} className="animate-spin" />
              Saving...
            </>
          ) : (
            <>
              <Save size={18} />
              Save Settings
            </>
          )}
        </button>

      </form>
    </div>
  );
};

export default AdminSettings;
