import React from 'react';

const ResultManagement = () => {
  return (
    <div className="bg-gray-100 text-black font-sans p-6 min-h-screen">
      <h2 className="text-2xl font-semibold text-center mb-6">
        Result Management
      </h2>

      {/* Publish Results Form */}
      <section className="bg-white p-4 shadow rounded-lg">
        <h3 className="text-lg font-bold text-gray-800 mb-3">Publish Results</h3>
        <form className="space-y-3">
          <input
            type="text"
            className="p-2 border rounded w-full"
            placeholder="Candidate Name"
          />
          <input
            type="text"
            className="p-2 border rounded w-full"
            placeholder="Job ID or Title"
          />
          <input
            type="text"
            className="p-2 border rounded w-full"
            placeholder="Result Status (e.g. Selected, Rejected)"
          />
          <button
            type="submit"
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
          >
            Submit Result
          </button>
        </form>
      </section>

      {/* Published Results Table */}
      <section className="mt-6 bg-white p-4 shadow rounded-lg">
        <h3 className="text-lg font-bold text-gray-800 mb-3">Published Results</h3>
        <table className="table-auto w-full text-left border-collapse">
          <thead className="bg-gray-100 text-gray-800">
            <tr>
              <th className="px-4 py-2 border">Candidate</th>
              <th className="px-4 py-2 border">Job Title</th>
              <th className="px-4 py-2 border">Status</th>
              <th className="px-4 py-2 border">Action</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="px-4 py-2 border">Prince</td>
              <td className="px-4 py-2 border">Full stack Developer</td>
              <td className="px-4 py-2 border text-green-700 font-semibold">Selected</td>
              <td className="px-4 py-2 border">
                <button className="text-blue-700 hover:underline">Edit</button>
              </td>
            </tr>
            <tr>
              <td className="px-4 py-2 border">Sudhanshu Gupta</td>
              <td className="px-4 py-2 border">FrontEnd Developer</td>
              <td className="px-4 py-2 border text-green-700 font-semibold">Selected</td>
              <td className="px-4 py-2 border">
                <button className="text-blue-700 hover:underline">Edit</button>
              </td>
            </tr>
             <tr>
              <td className="px-4 py-2 border">Aditya Rai</td>
              <td className="px-4 py-2 border"> Developer</td>
              <td className="px-4 py-2 border text-red-600 font-semibold">Rejected</td>
              <td className="px-4 py-2 border">
                <button className="text-blue-700 hover:underline">Edit</button>
              </td>
            </tr>
            {/* More result rows can be added here */}
          </tbody>
        </table>
      </section>
    </div>
  );
};

export default ResultManagement;
