import React from "react";

interface Feature {
  title: string;
  desc: string;
}

const features: Feature[] = [
  { title: "Product Analytics", desc: "Track which products perform best and why." },
  { title: "Revenue Forecasting", desc: "Predict sales trends with AI-powered forecasts." },
  { title: "Customer Insights", desc: "Understand your audience like never before." },
];

const Features: React.FC = () => {
  return (
    <section className="py-20 px-8 md:px-20 bg-gray-100">
      <h2 className="text-4xl font-bold text-center mb-12">Features</h2>
      <div className="grid md:grid-cols-3 gap-8">
        {features.map((feature, idx) => (
          <div key={idx} className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition">
            <h3 className="text-2xl font-semibold mb-4">{feature.title}</h3>
            <p className="text-gray-600">{feature.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Features;
