"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { FaChevronDown, FaBars, FaTimes } from "react-icons/fa";
import { DOMAIN } from "../env";

interface NavbarProps {
  selectedCourse?: string | null;
}

interface DiplomaProgram {
  id: number;
  diplomaName: string;
  description: string;
  features: string[];
  images: string[];
}

interface CommunityProgram {
  id: number;
  programName: string;
  description: string;
  features: string[];
  images: string[];
}

interface Course {
  id: number;
  courseName: string;
  title: string;
  duration: string;
  description: string;
  content: string;
  category: string;
  features: string[];
  images: string[];
}

const Navbar = ({ selectedCourse }: NavbarProps) => {
  const [showCoursesDropdown, setShowCoursesDropdown] = useState(false);
  const [showDiplomaDropdown, setShowDiplomaDropdown] = useState(false);
  const [showHelpDropdown, setShowHelpDropdown] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileCoursesOpen, setMobileCoursesOpen] = useState(false);
  const [mobileDiplomaOpen, setMobileDiplomaOpen] = useState(false);
  const [mobileHelpOpen, setMobileHelpOpen] = useState(false);
  const [diplomaPrograms, setDiplomaPrograms] = useState<DiplomaProgram[]>([]);
  const [communityPrograms, setCommunityPrograms] = useState<
    CommunityProgram[]
  >([]);
  const [showCommunityDropdown, setShowCommunityDropdown] = useState(false);
  const [mobileCommunityOpen, setMobileCommunityOpen] = useState(false);

  const [courses, setCourses] = useState<Course[]>([]);

  const router = useRouter();

  async function getCommunityPrograms() {
    const res = await fetch(`${DOMAIN}/api/public/community-programs`);
    if (!res.ok) throw new Error("Failed to fetch community programs");
    const data = await res.json();
    return data.data as CommunityProgram[];
  }

  useEffect(() => {
    getCommunityPrograms().then(setCommunityPrograms).catch(console.error);
  }, []);

  const handleCommunityClick = (id: number) => {
    router.push(`/community-programs/${id}`);
    setShowCommunityDropdown(false);
    setMobileMenuOpen(false);
  };

  async function getDiplomaPrograms() {
    const res = await fetch(`${DOMAIN}/api/public/diplomas`);

    if (!res.ok) {
      throw new Error("Failed to fetch diploma programs");
    }

    const data = await res.json();
    return data.data as DiplomaProgram[];
  }

  async function getCourses() {
    const res = await fetch(`${DOMAIN}/api/public/courses`);

    if (!res.ok) {
      throw new Error("Failed to fetch courses");
    }

    const data = await res.json();
    return data.data as Course[];
  }

  useEffect(() => {
    getCourses().then(setCourses).catch(console.error);
  }, []);

  useEffect(() => {
    getDiplomaPrograms().then(setDiplomaPrograms).catch(console.error);
  }, []);

  const helpOptions = [
    { name: "FAQs", slug: "faqs" },
    { name: "Contact Us", slug: "contact-us" },
  ];

  const handleCourseClick = (id: number) => {
    router.push(`/courses/${id}`);
    setShowCoursesDropdown(false);
    setMobileMenuOpen(false);
  };

  const handleDiplomaClick = (id: number) => {
    router.push(`/diploma-programs/${id}`);
    setShowDiplomaDropdown(false);
    setMobileMenuOpen(false);
  };

  const handleHelpClick = (slug: string) => {
    router.push(`/${slug}`);
    setShowHelpDropdown(false);
    setMobileMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-100 shadow-2xl">
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <div className="flex items-center gap-8">
            <Link href="/">
              <Image
                src="/vedu.png"
                alt="Vedu Logo"
                width={160}
                height={90}
                className="object-contain hover:scale-105 transition-transform duration-300 cursor-pointer"
              />
            </Link>

            <div className="hidden md:flex items-center gap-6">
              <div
                className="relative"
                onMouseEnter={() => setShowCoursesDropdown(true)}
                onMouseLeave={() => setShowCoursesDropdown(false)}
              >
                <button className="text-gray-700 hover:text-blue-600 font-medium flex items-center gap-1 cursor-pointer">
                  Courses
                  <FaChevronDown
                    className={`text-sm transition-transform duration-300 ${
                      showCoursesDropdown ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <div
                  className={`absolute mt-2 w-56 bg-white border border-gray-200 rounded-lg shadow-lg overflow-hidden transition-all duration-300 ${
                    showCoursesDropdown
                      ? "opacity-100 visible translate-y-0"
                      : "opacity-0 invisible -translate-y-2"
                  }`}
                >
                  <div className="max-h-96 overflow-y-auto">
                    {courses.map((course) => (
                      <button
                        key={course.id}
                        onClick={() => handleCourseClick(course.id)}
                        className={`w-full text-left px-4 py-3 cursor-pointer border-b border-gray-100 last:border-b-0 text-sm font-medium hover:bg-blue-50 hover:text-blue-600 ${
                          selectedCourse === course.courseName
                            ? "bg-blue-100 text-blue-600"
                            : "text-gray-700"
                        }`}
                      >
                        {course.courseName}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <Link
                href="/careers"
                className="text-gray-700 hover:text-blue-600 font-medium cursor-pointer"
              >
                Careers
              </Link>

              <Link
                href="/blogs"
                className="text-gray-700 hover:text-blue-600 font-medium cursor-pointer"
              >
                Blogs
              </Link>

              <div
                className="relative"
                onMouseEnter={() => setShowDiplomaDropdown(true)}
                onMouseLeave={() => setShowDiplomaDropdown(false)}
              >
                <button className="text-gray-700 hover:text-blue-600 font-medium flex items-center gap-1 cursor-pointer">
                  Diploma Programs
                  <FaChevronDown
                    className={`text-sm transition-transform duration-300 ${
                      showDiplomaDropdown ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <div
                  className={`absolute mt-2 w-64 bg-white border border-gray-200 rounded-lg shadow-lg overflow-hidden transition-all duration-300 ${
                    showDiplomaDropdown
                      ? "opacity-100 visible translate-y-0"
                      : "opacity-0 invisible -translate-y-2"
                  }`}
                >
                  {diplomaPrograms.map((program) => (
                    <button
                      key={program.id}
                      onClick={() => handleDiplomaClick(program.id)}
                      className="w-full text-left px-4 py-3 cursor-pointer text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors border-b border-gray-100 last:border-b-0 text-sm font-medium"
                    >
                      {program.diplomaName}
                    </button>
                  ))}
                </div>
              </div>

              <div
                className="relative"
                onMouseEnter={() => setShowCommunityDropdown(true)}
                onMouseLeave={() => setShowCommunityDropdown(false)}
              >
                <button className="text-gray-700 hover:text-blue-600 font-medium flex items-center gap-1 cursor-pointer">
                  Community Programs
                  <FaChevronDown
                    className={`text-sm transition-transform duration-300 ${
                      showCommunityDropdown ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <div
                  className={`absolute mt-2 cursor-pointer w-64 bg-white border border-gray-200 rounded-lg shadow-lg overflow-hidden transition-all duration-300 ${
                    showCommunityDropdown
                      ? "opacity-100 visible translate-y-0"
                      : "opacity-0 invisible -translate-y-2"
                  }`}
                >
                  {communityPrograms.map((program) => (
                    <button
                      key={program.id}
                      onClick={() => handleCommunityClick(program.id)}
                      className="w-full cursor-pointer text-left px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors border-b border-gray-100 last:border-b-0 text-sm font-medium"
                    >
                      {program.programName}
                    </button>
                  ))}
                </div>
              </div>

              <div
                className="relative"
                onMouseEnter={() => setShowHelpDropdown(true)}
                onMouseLeave={() => setShowHelpDropdown(false)}
              >
                <button className="text-gray-700 hover:text-blue-600 font-medium flex items-center gap-1 cursor-pointer">
                  Help
                  <FaChevronDown
                    className={`text-sm transition-transform duration-300 ${
                      showHelpDropdown ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <div
                  className={`absolute mt-2 w-32 bg-white border border-gray-200 rounded-lg shadow-lg overflow-hidden transition-all duration-300 ${
                    showHelpDropdown
                      ? "opacity-100 visible translate-y-0"
                      : "opacity-0 invisible -translate-y-2"
                  }`}
                >
                  {helpOptions.map((option, i) => (
                    <button
                      key={i}
                      onClick={() => handleHelpClick(option.slug)}
                      className="w-full text-left px-4 py-3 text-gray-700 cursor-pointer hover:bg-blue-50 hover:text-blue-600 transition-colors border-b border-gray-100 last:border-b-0 text-sm font-medium"
                    >
                      {option.name}
                    </button>
                  ))}
                </div>
              </div>

              <Link
                href="/contact-us"
                className="text-gray-700 hover:text-blue-600 font-medium cursor-pointer"
              >
                Contact Us
              </Link>
            </div>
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

            <Link href="/innovators" className="hidden md:block">
              <Image
                src="/veduinnovators.png"
                alt="Vedu Innovators Logo"
                width={130}
                height={100}
                className="object-contain hover:scale-105 transition-transform duration-300 cursor-pointer"
              />
            </Link>

            <div className="md:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-gray-700 hover:text-blue-600"
              >
                {mobileMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
              </button>
            </div>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="absolute top-full left-0 w-full bg-white border-t border-gray-200 shadow-lg md:hidden z-40">
            <div className="flex flex-col px-4 py-4 gap-0">
              <div className="border-b border-gray-200">
                <button
                  onClick={() => setMobileCoursesOpen(!mobileCoursesOpen)}
                  className="w-full text-left py-3 text-gray-700 font-medium flex items-center justify-between cursor-pointer hover:text-blue-600"
                >
                  Courses
                  <FaChevronDown
                    className={`text-sm transition-transform duration-300 ${
                      mobileCoursesOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {mobileCoursesOpen && (
                  <div className="bg-gray-50 max-h-48 overflow-y-auto">
                    {courses.map((course) => (
                      <button
                        key={course.id}
                        onClick={() => handleCourseClick(course.id)}
                        className="w-full text-left px-6 py-2 text-sm text-gray-600 hover:text-blue-600 hover:bg-blue-50 cursor-pointer"
                      >
                        {course.courseName}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <Link href="/careers" className="border-b border-gray-200">
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full text-left py-3 text-gray-700 font-medium cursor-pointer hover:text-blue-600"
                >
                  Careers
                </button>
              </Link>

              <Link href="/blogs" className="border-b border-gray-200">
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full text-left py-3 text-gray-700 font-medium cursor-pointer hover:text-blue-600"
                >
                  Blogs
                </button>
              </Link>

              <div className="border-b border-gray-200">
                <button
                  onClick={() => setMobileDiplomaOpen(!mobileDiplomaOpen)}
                  className="w-full text-left py-3 text-gray-700 font-medium flex items-center justify-between cursor-pointer hover:text-blue-600"
                >
                  Diploma Programs
                  <FaChevronDown
                    className={`text-sm transition-transform duration-300 ${
                      mobileDiplomaOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {mobileDiplomaOpen && (
                  <div className="bg-gray-50 max-h-48 overflow-y-auto">
                    {diplomaPrograms.map((program) => (
                      <button
                        key={program.id}
                        onClick={() => handleDiplomaClick(program.id)}
                        className="w-full text-left px-6 py-2 text-sm text-gray-600 hover:text-blue-600 hover:bg-blue-50 cursor-pointer"
                      >
                        {program.diplomaName}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="border-b border-gray-200">
                <button
                  onClick={() => setMobileCommunityOpen(!mobileCommunityOpen)}
                  className="w-full text-left py-3 text-gray-700 font-medium flex items-center justify-between cursor-pointer hover:text-blue-600"
                >
                  Community Programs
                  <FaChevronDown
                    className={`text-sm transition-transform duration-300 ${
                      mobileCommunityOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {mobileCommunityOpen && (
                  <div className="bg-gray-50 max-h-48 overflow-y-auto">
                    {communityPrograms.map((program) => (
                      <button
                        key={program.id}
                        onClick={() => handleCommunityClick(program.id)}
                        className="w-full text-left px-6 py-2 text-sm text-gray-600 hover:text-blue-600 hover:bg-blue-50 cursor-pointer"
                      >
                        {program.programName}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="border-b border-gray-200">
                <button
                  onClick={() => setMobileHelpOpen(!mobileHelpOpen)}
                  className="w-full text-left py-3 text-gray-700 font-medium flex items-center justify-between cursor-pointer hover:text-blue-600"
                >
                  Help
                  <FaChevronDown
                    className={`text-sm transition-transform duration-300 ${
                      mobileHelpOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {mobileHelpOpen && (
                  <div className="bg-gray-50">
                    {helpOptions.map((option, i) => (
                      <button
                        key={i}
                        onClick={() => handleHelpClick(option.slug)}
                        className="w-full text-left px-6 py-2 text-sm text-gray-600 hover:text-blue-600 hover:bg-blue-50 cursor-pointer"
                      >
                        {option.name}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <Link
                href="/contact-us"
                className="border-b py-2 text-gray-600 border-gray-200"
                onClick={() => setMobileMenuOpen(false)}
              >
                Contact Us
              </Link>

              <Link href="/innovators">
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full text-left py-3 text-gray-700 font-medium cursor-pointer hover:text-blue-600"
                >
                  Vedu Innovators
                </button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
