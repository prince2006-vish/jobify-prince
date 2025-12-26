import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Eye, EyeOff } from 'lucide-react';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';
const Login = () => {
  const navigate = useNavigate(); // for redirection
  const [showPassword, setShowPassword] = useState(false);

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const [data, setData] = useState({
    email: '',
    password: '',
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setData((prev) => ({ ...prev, [name]: value }));
  };

  useEffect(() => {
    console.log('Login data:', data);
  }, [data]);

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    try {
  const res = await axios.post('http://localhost:8080/api/user/login', data);
      console.log(res, 'this is login response');

      if (res?.data?.success) {
        toast.success(res?.data?.message || 'Login Successful!');
        navigate('/dashboard'); // 🔁 Redirect to Admin Dashboard
      } else {
        toast.error(res?.data?.message || 'Login failed');
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || 'Login error');
      console.error('Error during login:', error);
    }
  };

  return (
    <div className="bg-gradient-to-br from-white to-green-50 min-h-screen flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white text-gray-700 p-10 rounded-xl shadow-2xl">
        <h2 className="text-4xl font-bold text-center text-[#5bbc2e] mb-8 underline">
          Login
        </h2>

        <form className="space-y-6" onSubmit={handleFormSubmit}>
          <div>
            <label className="block mb-2 font-medium">JobSeeker ID</label>
            <input
              type="email"
              name="email"
              value={data.email}
              onChange={handleInputChange}
              placeholder="Enter your email"
              className="input input-bordered w-full bg-white hover:border-[#5bbc2e] focus:border-[#5bbc2e]"
              required
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">Password</label>
            <div className="relative">
              <input
                id="passwordInput"
                type={showPassword ? 'text' : 'password'}
                name="password"
                value={data.password}
                onChange={handleInputChange}
                placeholder="Enter your password"
                className="input input-bordered w-full pr-10 bg-white hover:border-[#5bbc2e] focus:border-[#5bbc2e]"
                required
              />
              <span
                className="absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer text-gray-500"
                onClick={togglePasswordVisibility}
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                className="checkbox checkbox-sm checkbox-success"
              />
              <label className="text-sm">Remember me</label>
            </div>

            <Link to="/forgot-password" className="text-sm text-blue-600 hover:underline">
              Forgot Password?
            </Link>
          </div>

          <button
            type="submit"
            className="btn bg-[#5bbc2e] text-white w-full hover:bg-[#4db62c]"
          >
            Login
          </button>

          <div>
            <button className="w-full flex items-center justify-center gap-2 border border-gray-300 rounded-lg py-2 hover:shadow-md">
              <img
                src="https://img.icons8.com/color/16/google-logo.png"
                alt="Google"
              />
              Continue with Google
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
