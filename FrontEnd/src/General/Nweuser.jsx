import React, { useState ,  useEffect } from 'react';
// import { use } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
const Nweuser = () => {
  const [data, setData] = useState({
    username: '',
    email: '',
    password: '',
  });

  const handleInputChange = (e) => {
    const{name , value} = e.target;
    // console.log("this ia name", name);
    // console.log("this ia value", value);
    setData(prev =>({...prev , [name]: value}));
  }
    useEffect(() => {
      console.log(data)
    },[data])

    const handleFormSubmit = async (e) => {
      e.preventDefault();
      try {
  const res = await axios.post("http://localhost:8080/api/user/register", data);
       console.log(res ,"this is register response");
       toast.success(res?.data?.message);

      } catch (error) {
        console.error("Error during registration:", error);
        toast.error(error?.response?.data?.message);
      }
    }

  return (
    <div className="min-h-screen bg-white text-gray-800 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-6xl flex flex-col md:flex-row shadow-lg rounded-2xl overflow-hidden my-24">
        {/* Left Welcome Panel */}
        <div className="bg-gradient-to-br from-[#5bbc2ee2] to-[#4db31e7b] text-white flex flex-col justify-center items-center p-10 w-full md:w-1/3">
          <h2 className="text-3xl font-semibold mb-4 text-gray-100">Welcome</h2>
          <p className="text-center mb-6 text-gray-200">
            "Let’s get back to work — sign in now!"
          </p>
          <button className="bg-white text-gray-800 font-semibold py-2 px-6 rounded-full shadow hover:bg-gray-200 transition">
            <a href="http://10.198.255.88:3000/login">Login</a>
          </button>
        </div>

        {/* Right Registration Form */}
        <div className="bg-white w-full md:w-2/3 p-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-semibold text-gray-600">Apply as an Employee</h2>
            <div className="flex space-x-2">
              <button className="px-4 py-1 bg-[#7cd75c] text-white rounded-full">Employee</button>
            </div>
          </div>

          <form
            className="grid grid-cols-1 md:grid-cols-2 gap-4" onSubmit={(e) => {handleFormSubmit(e)}}
          >
            <input
              type="text"
              name="username"
              placeholder="Username *"
              value={data.username}
              onChange={(e) => handleInputChange(e)}
              className="p-3 border border-gray-300 rounded-md"
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email *"
              value={data.email}
              onChange={(e) => handleInputChange(e)}
              className="p-3 border border-gray-300 rounded-md"
              required
            />

            <input
              type="password"
              name="password"
              placeholder="Password *"
              onChange={(e) => handleInputChange(e)}
              value={data.password}
              className="p-3 border border-gray-300 rounded-md"
              required
            />

            <div className="mt-6 flex justify-end md:col-span-2">
              <button
                type="submit"
                className="bg-[#5bbc2e] hover:bg-green-600 text-white font-semibold py-3 px-8 rounded-full transition"
              >
                Register
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Nweuser;
