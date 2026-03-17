import Image from "next/image";
import Link from "next/link";

const HeroSection = () => {
  return (
    <section className="relative bg-linear-to-b from-[#C5E2F2] to-white pt-24 md:pt-32 pb-16 md:pb-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="space-y-6 lg:space-y-8">
            <div className="inline-block px-6 py-2 bg-[#043C6C] text-white text-sm md:text-base font-semibold rounded-full shadow-md">
              Comprehensive Learning
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-5xl font-extrabold text-[#043C6C] leading-tight">
              Learn <span className="text-orange-500">Tech-Driven</span> Skills
              <br />
              That Accelerate Your Career
            </h1>

            <p className="text-gray-700 text-lg md:text-xl max-w-xl">
              Unlock your potential with expert-led courses, practical projects,
              and a supportive learning environment. Start building your future
              today!
            </p>

            <div className="flex flex-col sm:flex-row sm:gap-4 gap-3 mt-4">
              <Link href="/courses">
                <button className="cursor-pointer px-6 py-3 md:px-8 md:py-4 bg-orange-500 text-white font-bold rounded-2xl shadow-lg hover:bg-orange-600 transition-colors">
                  Get Started
                </button>
              </Link>
            </div>
          </div>

          <div className="relative w-full h-64 sm:h-80 md:h-96 lg:h-112">
            <Image
              src="/techsapana.jpeg"
              alt="Hero Image"
              fill
              className="object-cover rounded-xl shadow-2xl hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute -top-10 -left-10 w-32 h-32 bg-orange-200 rounded-full opacity-50 animate-pulse"></div>
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-blue-200 rounded-full opacity-40 animate-pulse"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
