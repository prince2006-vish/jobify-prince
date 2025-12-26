import React from 'react';

const Settings = () => {
  const handleLogout = () => {
    console.log('Logged out');
  };

  return (
    <div className="bg-gray-100 text-black font-sans p-6 min-h-screen">
      <h2 className="text-2xl font-semibold text-center text-gray-800 mb-6">
        Settings
      </h2>

      {/* Update Profile Section */}
      <section className="bg-white p-4 shadow rounded-lg mb-6">
        <h3 className="text-lg font-bold text-gray-800 mb-3">Update Profile</h3>
        <form className="space-y-3">
          <input
            type="text"
            className="p-2 border border-gray-300 rounded w-full"
            placeholder="Admin Name"
          />
          <input
            type="email"
            className="p-2 border border-gray-300 rounded w-full"
            placeholder="Email"
          />
          <input
            type="file"
            className="p-2 border border-gray-300 rounded w-full"
          />
          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Update Profile
          </button>
        </form>
      </section>

      {/* Change Password Section */}
      <section className="bg-white p-4 shadow rounded-lg">
        <h3 className="text-lg font-bold text-gray-800 mb-3">Change Password</h3>
        <form className="space-y-3">
          <input
            type="password"
            className="p-2 border border-gray-300 rounded w-full"
            placeholder="Current Password"
          />
          <input
            type="password"
            className="p-2 border border-gray-300 rounded w-full"
            placeholder="New Password"
          />
          <button
            type="submit"
            className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
          >
            Change Password
          </button>
        </form>
      </section>

      {/* Logout Section */}
      <section className="bg-white p-4 shadow rounded-lg mt-6">
        <h3 className="text-lg font-bold text-gray-800 mb-3">Logout</h3>
        <p className="text-gray-600 mb-4">
          Click below to securely log out from the admin panel.
        </p>
        <button
          onClick={handleLogout}
          className="bg-gray-700 text-white px-4 py-2 rounded hover:bg-gray-800"
        >
          Logout
        </button>
      </section>
    </div>
  );
};

export default Settings;
