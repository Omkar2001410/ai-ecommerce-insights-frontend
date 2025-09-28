import React from "react";
// import heroImg from "../assets/hero.png"; // optional image

const Hero = () => {
  return (
    <section className="bg-gray-900 text-white flex flex-col md:flex-row items-center justify-center min-h-screen">
      <div className="text-center md:text-left">
        <h1 className="text-4xl font-bold">Welcome to My Landing Page</h1>
        <p className="mt-4 text-lg">This is a simple hero section in TypeScript + React + TailwindCSS</p>
      </div>
      <div className="mt-6 md:mt-0 md:ml-10">
        <div className="bg-gray-700 w-80 h-80 flex items-center justify-center text-gray-300">
          Image Placeholder
        </div>
      </div>
    </section>
  );
};

export default Hero;