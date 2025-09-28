import React from "react";

const CTA: React.FC = () => {
  return (
    <section className="bg-gray-900 text-white py-20 px-8 md:px-20 text-center">
      <h2 className="text-4xl font-bold mb-6">Ready to grow your e-commerce business?</h2>
      <p className="text-gray-300 mb-6">
        Start using AI-driven insights today and take your sales to the next level.
      </p>
      <button className="bg-yellow-400 text-gray-900 px-8 py-4 rounded-lg font-semibold hover:bg-yellow-300">
        Get Started Now
      </button>
    </section>
  );
};

export default CTA;
