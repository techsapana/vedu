"use client";

import { FaLaptopCode, FaBriefcase, FaGraduationCap } from "react-icons/fa";
import Talking from "./Talking";
import BlogsSection from "./BlogsSection";

const BottomSection = () => {
  const features = [
    {
      icon: <FaLaptopCode className="text-white w-6 h-6" />,
      title: "Platform to Boost Your Tech Career",
      description:
        "Discover a transformative platform designed to elevate your tech career to new heights.",
    },
    {
      icon: <FaBriefcase className="text-white w-6 h-6" />,
      title: "Work-Ready Development Experience",
      description:
        "Gain real-world, work-ready development experience that prepares you for success in today's tech landscape.",
    },
    {
      icon: <FaGraduationCap className="text-white w-6 h-6" />,
      title: "Immersive Learning Experience",
      description:
        "Embark on an immersive learning journey that fosters a transformative educational experience.",
    },
  ];

  return (
    <section className="bg-white py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          {features.map((feature, index) => (
            <div
              key={index}
              className="flex flex-col items-center md:items-start p-6 bg-blue-50 rounded-xl shadow hover:shadow-lg transition-shadow"
            >
              <div className="bg-orange-500 p-4 rounded-full mb-4 inline-flex items-center justify-center">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-blue-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="text-center md:text-left space-y-4">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-black">
            Collaborate, Learn & Network Globally
          </h2>
          <p className="text-gray-500 text-base sm:text-lg max-w-3xl mx-auto md:mx-0">
            Achieve higher education while balancing full-time jobs with our
            flexible courses, personalized support, and networking
            opportunities.
          </p>
        </div>

        <div className="space-y-4 text-center md:text-left">
          <h3 className="text-3xl sm:text-4xl font-semibold text-[#043c6c]">
            From Our Insights
          </h3>
          <p className="text-gray-500 max-w-3xl mx-auto md:mx-0 text-base sm:text-lg">
            We ensure you&apos;re always informed and engaged. Explore a variety
            of topics through our diverse blogs, candid interviews, book
            reviews, and inspiring student testimonials.
          </p>
        </div>

        <div className="space-y-6">
          <h3 className="text-2xl sm:text-3xl font-semibold text-[#043c6c] text-center md:text-left">
            Latest Blogs
          </h3>
          <BlogsSection />
        </div>

        {/* Talking Section */}
        <Talking />
      </div>
    </section>
  );
};

export default BottomSection;
