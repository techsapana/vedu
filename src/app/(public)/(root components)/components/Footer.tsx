"use client";

import { DOMAIN } from "@/src/env";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

interface Course {
  id: number;
  title: string;
  courseName?: string;
}

interface Diploma {
  id: number;
  diplomaName: string;
}

const Footer = () => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [coursesLoading, setCoursesLoading] = useState(true);
  const [diplomas, setDiplomas] = useState<Diploma[]>([]);
  const [diplomasLoading, setDiplomasLoading] = useState(true);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const res = await fetch(`${DOMAIN}/api/public/courses`);
        const json = await res.json();
        if (json?.success) {
          setCourses(json.data || []);
        }
      } catch (error) {
        console.error("Failed to fetch courses for footer:", error);
      } finally {
        setCoursesLoading(false);
      }
    };

    fetchCourses();

    const fetchDiplomas = async () => {
      try {
        const res = await fetch(`${DOMAIN}/api/public/diplomas`);
        const json = await res.json();
        if (json?.success) {
          setDiplomas(json.data || []);
        }
      } catch (error) {
        console.error("Failed to fetch diplomas for footer:", error);
      } finally {
        setDiplomasLoading(false);
      }
    };

    fetchDiplomas();
  }, []);

  const visibleCourses = courses.slice(0, 6);
  const visibleDiplomas = diplomas.slice(0, 6);

  return (
    <footer className="bg-[#0a1f44] text-gray-300 py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-8">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <Image
                src="/vedu.png"
                alt="Vedu"
                width={180}
                height={48}
                className="w-auto h-12 object-contain"
              />
            </div>
            <p className="text-gray-400 leading-relaxed text-sm md:text-base">
              Vedu is the leading training institute for students. Training for
              IT skills can be an ongoing process, as technological advancements
              continue and improvements are made to help you stay ahead in your
              career.
            </p>
            <p className="text-sm text-gray-500 font-medium">
              Transforming Education with Vedu
            </p>
          </div>

          <div>
            <h4 className="text-white text-lg font-semibold mb-5 uppercase">
              Available Courses
            </h4>
            <ul className="space-y-3 text-sm">
              {coursesLoading &&
                Array.from({ length: 6 }).map((_, index) => (
                  <li
                    key={`course-skeleton-${index}`}
                    className="h-4 w-3/4 bg-white/10 rounded animate-pulse"
                  />
                ))}

              {!coursesLoading && visibleCourses.length === 0 && (
                <li className="text-gray-400">No courses available.</li>
              )}

              {!coursesLoading &&
                visibleCourses.map((course) => {
                  const label = course.courseName || course.title;
                  return (
                    <li key={course.id}>
                      <Link
                        href={`/courses/${course.id}`}
                        className="hover:text-orange-400 transition-colors"
                      >
                        {label}
                      </Link>
                    </li>
                  );
                })}
            </ul>
          </div>

          <div>
            <h4 className="text-white text-lg font-semibold mb-5 uppercase">
              Diploma Programs
            </h4>
            <ul className="space-y-3 text-sm">
              {diplomasLoading &&
                Array.from({ length: 6 }).map((_, index) => (
                  <li
                    key={`diploma-skeleton-${index}`}
                    className="h-4 w-3/4 bg-white/10 rounded animate-pulse"
                  />
                ))}

              {!diplomasLoading && visibleDiplomas.length === 0 && (
                <li className="text-gray-400">No diplomas available.</li>
              )}

              {!diplomasLoading &&
                visibleDiplomas.map((diploma) => (
                  <li key={diploma.id}>
                    <Link
                      href={`/diploma-programs/${diploma.id}`}
                      className="hover:text-orange-400 transition-colors"
                    >
                      {diploma.diplomaName}
                    </Link>
                  </li>
                ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white text-lg font-semibold mb-5 uppercase tracking-wide flex items-center gap-2">
              Contact Us
              <span className="text-yellow-400 text-xl">★★★</span>
            </h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <span className="text-orange-400 text-xl">✉️</span>
                <div>
                  <a
                    href="mailto:info@vedu.edu.np"
                    className="hover:text-orange-400 transition-colors"
                  >
                    info@vedu.edu.np
                  </a>
                  <br />
                  <a
                    href="mailto:support@vedu.edu.np"
                    className="hover:text-orange-400 transition-colors"
                  >
                    support@vedu.edu.np
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-orange-400 text-xl">📍</span>
                <span>Kumaripati, Lalitpur</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-orange-400 text-xl">🕒</span>
                <span>Sunday - Friday: 7:00 AM to 6:00 PM</span>
              </li>
              <li className="space-y-2">
                <div className="flex items-start gap-3">
                  <span className="text-orange-400 text-xl">📞</span>
                  <div className="space-y-1">
                    <div>
                      <a
                        href="tel:+977980-1256265"
                        className="hover:text-orange-400 transition-colors"
                      >
                        +977 980-1256265
                      </a>
                      <span className="text-gray-500 ml-2">(Primary)</span>
                    </div>
                    <div>
                      <a
                        href="tel:+977980-1256266"
                        className="hover:text-orange-400 transition-colors"
                      >
                        +977 980-1256266
                      </a>
                    </div>
                    <div>
                      <a
                        href="tel:+977982-3363427"
                        className="hover:text-orange-400 transition-colors"
                      >
                        +977 982-3363427
                      </a>
                    </div>
                  </div>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-700 text-center text-sm text-gray-500">
          <p>© {new Date().getFullYear()} VEDU®. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
