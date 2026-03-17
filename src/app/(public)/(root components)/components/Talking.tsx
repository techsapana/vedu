"use client";

import Image from "next/image";
import {
  FaQuoteLeft,
  FaChevronLeft,
  FaChevronRight,
  FaUserCircle,
} from "react-icons/fa";
import { useState } from "react";

const testimonials = [
  {
    name: "Bishan Mahat",
    role: "Digital Marketing Expert",
    quote:
      "Vedu's Digital Marketing course was outstanding! The comprehensive curriculum covered all crucial areas, and hands-on assignments allowed me to apply theory in practice. The instructors were highly experienced and supportive. I now feel confident running successful digital marketing campaigns. Strongly recommend!",
    image: "/file.svg",
  },
  {
    name: "Ganesh Thapa",
    role: "Graphics Designer",
    quote:
      "The Photoshop course at Vedu was amazing! The curriculum was well-structured, and hands-on projects significantly boosted my skills. The instructors were knowledgeable and supportive. I now feel confident creating professional-quality graphics.",
    image: "/file.svg",
  },
  {
    name: "Adhyan Adhakari",
    role: "DevOps Engineer",
    quote:
      "As a software development student, I was impressed by Vedu's instructors and their ability to ignite genuine passion for the subject. The curriculum was thorough and engaging, providing an enriching learning journey.",
    image: "/file.svg",
  },
  {
    name: "Sita Sharma",
    role: "Full Stack Developer",
    quote:
      "Vedu's Full Stack Development program helped me land my first developer job. The hands-on projects, mentorship, and career guidance were outstanding. I highly recommend Vedu to anyone looking to grow in tech!",
    image: "/file.svg",
  },
];

const Talking = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevTestimonial = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1,
    );
  };

  const nextTestimonial = () => {
    setCurrentIndex((prev) =>
      prev === testimonials.length - 1 ? 0 : prev + 1,
    );
  };

  return (
    <section className="bg-gray-50 py-16 md:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="text-center">
          <p className="text-sm md:text-base font-semibold text-red-500">
            Our Students Feedback
          </p>
          <h2 className="mt-2 text-3xl md:text-4xl lg:text-5xl font-extrabold text-[#043C6C]">
            What Are They Talking About{" "}
            <span className="text-blue-700">Vedu</span>?
          </h2>
        </div>

        <div className="relative">
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {testimonials.map((testimonial, index) => (
                <div
                  key={index}
                  className="shrink-0 w-full md:w-1/2 lg:w-1/3 px-2"
                >
                  <div className="bg-white rounded-xl shadow-lg p-8 flex flex-col justify-between h-full hover:shadow-2xl transition-shadow duration-300">
                    <div className="text-orange-500 text-4xl mb-4">
                      <FaQuoteLeft />
                    </div>
                    <p className="text-gray-600 text-base md:text-lg leading-relaxed mb-6">
                      {testimonial.quote}
                    </p>
                    <div className="flex items-center gap-4 mt-auto">
                      <div className="w-14 h-14 rounded-full overflow-hidden border border-gray-200 shrink-0">
                        {testimonial.image === "/file.svg" ? (
                          <div className="w-full h-full flex items-center justify-center bg-gray-100 text-gray-400">
                            <FaUserCircle className="w-10 h-10" />
                          </div>
                        ) : (
                          <Image
                            src={testimonial.image}
                            alt={testimonial.name}
                            width={56}
                            height={56}
                            className="w-full h-full object-cover"
                          />
                        )}
                      </div>
                      <div>
                        <h4 className="text-lg font-semibold text-[#043C6C]">
                          {testimonial.name}
                        </h4>
                        <p className="text-sm text-gray-500">
                          {testimonial.role}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={prevTestimonial}
            className="absolute top-1/2 left-0 -translate-y-1/2 bg-white border border-gray-300 rounded-full p-3 shadow hover:bg-gray-100 transition"
          >
            <FaChevronLeft />
          </button>
          <button
            onClick={nextTestimonial}
            className="absolute top-1/2 right-0 -translate-y-1/2 bg-white border border-gray-300 rounded-full p-3 shadow hover:bg-gray-100 transition"
          >
            <FaChevronRight />
          </button>
        </div>

        <div className="flex justify-center items-center gap-4 mt-6">
          {testimonials.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`w-3 h-3 rounded-full transition-colors ${
                currentIndex === idx ? "bg-blue-700" : "bg-gray-300"
              }`}
              aria-label={`Go to testimonial ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Talking;
