import React from "react";

const Navbar: React.FC = () => {
  return (
    <nav className="flex justify-between items-center py-6 px-8 bg-gray-900 text-white">
      <div className="text-2xl font-bold">AI E-Commerce</div>
      <ul className="flex space-x-6">
        {["Home", "Features", "Pricing", "Contact"].map((item) => (
          <li key={item} className="hover:text-yellow-400 cursor-pointer">{item}</li>
        ))}
      </ul>
      <button className="bg-yellow-400 text-gray-900 px-4 py-2 rounded-lg font-semibold hover:bg-yellow-300">
        Get Started
      </button>
    </nav>
  );
};

export default Navbar;
