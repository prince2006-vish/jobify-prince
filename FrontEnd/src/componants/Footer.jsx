import React from "react";
import {
  FaFacebookF,
  FaGoogle,
  FaTwitter,
  FaInstagram,
  
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-gray-200 text-gray-800 pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-5 gap-10">
        {/* Brand Section */}
        <div>
          <div className="flex items-center space-x-2 mb-4">
            <div className="bg-green-100 p-2 rounded-full">
              <img
                src="jobify-icon.png"
                alt="logo"
                className="w-6 h-6 invert"
              />
            </div>
            <h1 className="text-2xl font-bold">Jobify</h1>
          </div>
          <p className="text-sm mb-4">
            Lorem Ipsum is simply dummy text of printing and type setting
            industry. Lorem Ipsum been industry standard dummy text ever since.
          </p>
          <div className="flex space-x-4">
            <div className="bg-green-600 text-white p-2 rounded-full hover:bg-green-400">
              <a href="#"> <FaFacebookF /></a>
             
            </div>
            <div className="bg-green-600 text-white p-2 rounded-full hover:bg-green-400">
              <a href="#"><FaGoogle /></a>
            </div>
            <div className="bg-green-600 text-white p-2 rounded-full hover:bg-green-400">
              <a href="#"><FaTwitter /></a>
            </div>
            <div className="bg-green-600 text-white p-2 rounded-full hover:bg-green-400">
             <a href="#"><FaInstagram /></a> 
            </div>
            
          </div>
        </div>

        {/* Columns */}
        <FooterColumn
          title="Job Categories"
          links={[
            "Work from Home",
            "Internship Job",
            "Freelancer Job",
            "Part Time Job",
            "Full Time Job",
          ]}
        />
        <FooterColumn
          title="Job Type"
          links={[
            "Create Account",
            "Career Counseling",
            "My Oficiona",
            "FAQ",
            "Report a Problem",
          ]}
        />
        <FooterColumn
          title="Resources"
          links={[
            "My Account",
            "Support",
            "How It Works",
            "Underwriting",
            "Employers",
          ]}
        />
        <FooterColumn
          title="Quick Links"
          links={[
            "Jobs Listing",
            "About Us",
            "Contact Us",
            "Privacy Policy",
            "Term & Condition",
          ]}
        />
      </div>

      <div className="text-center text-sm text-gray-600 py-6 mt-8 border-t border-gray-300">
        Copyright © 2025 By Priyanshu Vishwakarma.
      </div>
    </footer>
  );
}

function FooterColumn({ title, links }) {
  return (
    <div>
      <h4 className="text-lg font-semibold mb-4 border-b-2 border-green-500 inline-block">
        {title}
      </h4>
      <ul className="space-y-2 text-sm">
        {links.map((link, index) => (
          <li key={index} className="text-gray-700 hover:text-green-600 cursor-pointer">
            &raquo; {link}
          </li>
        ))}
      </ul>
    </div>
  );
}
