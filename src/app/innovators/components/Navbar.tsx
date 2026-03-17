"use client";

import Image from "next/image";
import Link from "next/link";

const InnovatorsNavbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white shadow-md">
      <div className="max-w-8xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/innovators#home" className="cursor-pointer">
          <Image
            src="/veduinnovators.png"
            alt="Vedu Innovators"
            width={160}
            height={100}
            className="object-contain transition-transform duration-300 hover:scale-110"
          />
        </Link>

        <div className="flex items-center gap-8 font-medium text-gray-700">
          <Link
            href="/innovators#home"
            className="cursor-pointer hover:text-blue-600"
          >
            Home
          </Link>

          <Link
            href="/innovators#courses"
            className="cursor-pointer hover:text-blue-600"
          >
            Courses
          </Link>

          <Link
            href="/innovators#about"
            className="cursor-pointer hover:text-blue-600"
          >
            About Us
          </Link>

          <Link
            href="/innovators#projects"
            className="cursor-pointer hover:text-blue-600"
          >
            Student Projects
          </Link>

          <Link
            href="/innovators#team"
            className="cursor-pointer hover:text-blue-600"
          >
            Our Team
          </Link>

          <Link
            href="/innovators#contact"
            className="cursor-pointer hover:text-blue-600"
          >
            Contact
          </Link>
        </div>

        <div className="flex items-center gap-4">
          <a href="https://techsapana.com/" target="_blank">
            <div className="hidden md:flex items-center justify-center w-14 h-14 bg-gray-200 rounded-lg overflow-hidden">
              <Image
                src="/techsapana.jpeg"
                alt="Tech Sapana Logo"
                width={56}
                height={56}
                className="object-contain hover:scale-105 transition-transform duration-300 cursor-pointer"
              />
            </div>
          </a>

          <Link href="/" className="cursor-pointer">
            <Image
              src="/vedu.png"
              alt="Vedu Logo"
              width={70}
              height={70}
              className="object-contain transition-transform duration-300 hover:scale-110"
            />
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default InnovatorsNavbar;
