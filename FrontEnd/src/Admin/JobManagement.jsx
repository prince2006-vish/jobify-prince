import React from 'react';

const JobManagement = () => {
  return (
    <div className="bg-gray-100 text-black font-sans p-6 min-h-screen">
      <h2 className="text-2xl font-semibold text-center mb-6">
        Job Management
      </h2>

      {/* Add New Job Form */}
      <section className="bg-white p-4 shadow rounded-lg mb-6">
        <h3 className="text-lg font-bold text-gray-800 mb-2">Add New Job</h3>
        <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Job Title"
            className="p-2 border rounded"
          />
          <input
            type="text"
            placeholder="Category"
            className="p-2 border rounded"
          />
          <input
            type="text"
            placeholder="Location"
            className="p-2 border rounded"
          />
          <input
            type="text"
            placeholder="Qualification"
            className="p-2 border rounded"
          />
          <textarea
            placeholder="Job Description"
            className="p-2 border rounded md:col-span-2"
          ></textarea>
          <button
            type="submit"
            className="bg-green-600 text-white px-4 py-2 rounded mt-2 w-fit hover:bg-green-700"
          >
            Post Job
          </button>
        </form>
      </section>

      {/* Existing Jobs Table */}
      <section className="bg-white p-4 shadow rounded-lg">
        <h3 className="text-lg font-bold text-gray-800 mb-3">Existing Jobs</h3>
        <table className="w-full table-auto text-sm text-left">
          <thead className="bg-green-100 text-gray-800">
            <tr>
              <th className="p-2">Title</th>
              <th className="p-2">Location</th>
              <th className="p-2">Status</th>
              <th className="p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-t">
              <td className="p-2">Frontend Developer</td>
              <td className="p-2">Delhi</td>
              <td className="p-2 text-green-800 font-medium">Active</td>
              <td className="p-2 space-x-3">
                <button className="text-blue-700 hover:underline">Edit</button>
                <button className="text-red-700 hover:underline">Delete</button>
              </td>
            </tr>
            {/* More rows can be added dynamically here */}
          </tbody>
        </table>
      </section>
    </div>
  );
};

export default JobManagement;
