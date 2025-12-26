import React from 'react';
import { FaLinkedin, FaGithub, FaInstagram, FaTwitter, FaFacebook } from 'react-icons/fa';

const Profile = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 flex items-center justify-center p-6">
      <div className="max-w-3xl w-full bg-white shadow-2xl rounded-2xl p-8">
        {/* Profile Header */}
        <div className="flex flex-col items-center text-center">
          <img
            src="picprince1.jpeg"
            alt="Prince Vishwakarma"
            className="w-40 h-40 object-cover rounded-full border-4 border-blue-500 shadow-lg mb-4"
          />
          <h1 className="text-3xl font-bold text-gray-800">Prince Vishwakarma</h1>
          <p className="text-gray-600">Diploma in Computer Science Engineering</p>

          {/* Social Icons */}
          <div className="flex space-x-4 mt-4">
            <a href="https://www.linkedin.com/in/aditya-rai/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 text-xl">
              <FaLinkedin />
            </a>
            <a href="https://github.com/princevishwakarma2006" target="_blank" rel="noopener noreferrer" className="text-gray-800 hover:text-black text-xl">
              <FaGithub />
            </a>
            <a href="https://www.instagram.com/princev__2?igsh=MTV2Zzlwb284cjBtag==" target="_blank" rel="noopener noreferrer" className="text-pink-500 hover:text-pink-700 text-xl">
              <FaInstagram />
            </a>
            <a href="https://x.com/princemnf" target="_blank" rel="noopener noreferrer" className="text-black hover:text-gray-700 text-xl">
              <FaTwitter />
            </a>
            <a href="https://www.facebook.com/prince" target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:text-blue-700 text-xl">
              <FaFacebook />
            </a>
          </div>
        </div>

        {/* About Section */}
        <div className="mt-6 text-gray-700 space-y-4">
          <div>
            <h2 className="text-xl font-semibold">About Me</h2>
            <p>
              I am a passionate and dedicated computer science student with a strong interest in web development, programming, and emerging technologies.
            </p>
          </div>

          {/* Skills */}
          <div>
            <h2 className="text-xl font-semibold">Skills</h2>
            <ul className="list-disc ml-6">
              <li>HTML, CSS, JavaScript</li>
              <li>React.js, Bootstrap, Tailwind CSS</li>
              <li>C, Java</li>
              <li>MySQL, MongoDB</li>
            </ul>
          </div>

          {/* College Info */}
          <div>
            <h2 className="text-xl font-semibold">College Info</h2>
            <p><strong>College Name:</strong> Government Polytechnic Madhogarh Jalaun</p>
            <p><strong>Course:</strong> Diploma in Computer Science</p>
            <p><strong>Address:</strong> Ghazipur, Uttar Pradesh, India</p>
          </div>

          {/* Contact Info */}
          <div>
            <h2 className="text-xl font-semibold">Contact Information</h2>
            <p><strong>Phone:</strong> +91-8853260723</p>
            <p><strong>Email:</strong> princevishwaka123@gmail.com</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
