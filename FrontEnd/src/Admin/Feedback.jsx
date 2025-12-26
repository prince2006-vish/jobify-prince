import React from 'react';

const Feedback = () => {
  return (
    <div className="p-4">
      <h2 className="text-2xl font-semibold text-gray-800 mb-4 text-center">
        Feedback Panel
      </h2>

      <section className="bg-white p-4 shadow rounded-lg space-y-4 text-gray-800">
        <div className="border-b pb-2">
          <p className="font-medium">"Great interface and job filters!"</p>
          <span className="text-sm text-gray-500">– Prince, 22 Jnu 2025</span>
        </div>
        <div className="border-b pb-2">
          <p className="font-medium">"No job preview before final submission"</p>
          <span className="text-sm text-gray-500">– Aman, 01 Aug 2024</span>
        </div>
        <div className="border-b pb-2">
          <p className="font-medium">"Application process was quick and intuitive"</p>
          <span className="text-sm text-gray-500">– Aditya Rai, 27 Jun 2024</span>
        </div>
        <div className="border-b pb-2">
          <p className="font-medium">"Smooth job posting with minimal clicks"</p>
          <span className="text-sm text-gray-500">– Ansh, 25 Jun 2024</span>
        </div>
        <div className="border-b pb-2">
          <p className="font-medium">"Too many expired jobs still visible"</p>
          <span className="text-sm text-gray-500">– Sudhanshu, 25 Jun 2024</span>
        </div>
        <div className="border-b pb-2">
          <p className="font-medium">"Couldn’t upload resume last week"</p>
          <span className="text-sm text-gray-500">– Piyush, 18 Jul 2025</span>
        </div>
      </section>
    </div>
  );
};

export default Feedback;
