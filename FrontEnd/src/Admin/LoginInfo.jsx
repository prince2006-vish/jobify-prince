import React from 'react';

const LoginInfo = () => {
  return (
    <div className="bg-gray-100 text-black font-sans p-6 min-h-screen">
      <h2 className="text-2xl font-semibold text-center text-gray-800 mb-6">
        Login Info Panel
      </h2>

      <section className="bg-white p-4 shadow rounded-lg">
        <h3 className="text-lg font-bold text-gray-800 mb-3">Job Seeker Status</h3>
        <table className="table-auto w-full text-left border-collapse">
          <thead className="bg-gray-100 text-gray-800">
            <tr>
              <th className="px-4 py-2 border">Name</th>
              <th className="px-4 py-2 border">Email</th>
              <th className="px-4 py-2 border">Login Status</th>
              <th className="px-4 py-2 border">Action</th>
            </tr>
          </thead>
          <tbody>
            <tr className="hover:bg-gray-50">
              <td className="px-4 py-2 border">Prince Vishwakarma</td>
              <td className="px-4 py-2 border">prince123@gmail.com</td>
              <td className="px-4 py-2 border text-green-700 font-semibold">
                Approved
              </td>
              <td className="px-4 py-2 border">
                <button className="text-red-600 hover:underline">Block</button>
              </td>
            </tr>
            <tr className="hover:bg-gray-50">
              <td className="px-4 py-2 border">Adi Rai</td>
              <td className="px-4 py-2 border">ay@gmail.com</td>
              <td className="px-4 py-2 border text-red-600 font-semibold">
                Blocked
              </td>
              <td className="px-4 py-2 border">
                <button className="text-green-700 hover:underline">Approve</button>
              </td>
            </tr>
            {/* You can map more rows here dynamically */}
          </tbody>
        </table>
      </section>
    </div>
  );
};

export default LoginInfo;
