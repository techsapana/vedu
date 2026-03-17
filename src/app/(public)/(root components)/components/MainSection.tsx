"use client";

import { useEffect, useState } from "react";
import Card from "./Card";
import { DOMAIN } from "@/src/env";
import Image from "next/image";

interface Course {
  id: number;
  courseName?: string;
  title?: string;
  duration?: string;
  description?: string;
  category?: string;
  images?: string[];
}

interface Partner {
  id: number;
  imageUrl: string;
}

const MainSection = () => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [coursesLoading, setCoursesLoading] = useState(true);
  const [partners, setPartners] = useState<Partner[]>([]);
  const [partnersLoading, setPartnersLoading] = useState(true);

  const points = [
    "Internationally recognized certifications.",
    "Soft skills and professional development training.",
    "Hands-on project competitions to enhance practical skills.",
    "Collaboration with top organizations for curriculum relevance and internship opportunities.",
    "Access to a strong network of 2000+ peers and alumni.",
    "Continuous feedback from students and instructors to improve learning experience.",
    "Focus on project-based learning for real-world application.",
    "Industry-aligned training to make students job-ready.",
  ];

  const mid = Math.ceil(points.length / 2);
  const leftColumn = points.slice(0, mid);
  const rightColumn = points.slice(mid);
  const featuredCourses = courses.slice(0, 4);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const res = await fetch(`${DOMAIN}/api/public/courses`);
        const json = await res.json();
        if (json?.success) {
          setCourses(json.data || []);
        }
      } catch (error) {
        console.error("Failed to fetch courses:", error);
      } finally {
        setCoursesLoading(false);
      }
    };

    const fetchPartners = async () => {
      try {
        const res = await fetch(`${DOMAIN}/api/public/partners`);
        const json = await res.json();
        if (json?.success) {
          setPartners(json.data || []);
        }
      } catch (error) {
        console.error("Failed to fetch partners:", error);
      } finally {
        setPartnersLoading(false);
      }
    };

    fetchCourses();
    fetchPartners();
  }, []);

  return (
    <section className="pt-16 md:pt-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center lg:text-left">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Explore our <span className="text-blue-700">Courses</span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-4xl mx-auto lg:mx-0">
            At Vedu, we empower learners with the skills, certifications, and
            experiences needed to excel in the tech industry. From programming
            to digital marketing, our courses are designed to be practical,
            engaging, and aligned with industry demands.
          </p>
        </div>

        <div className="mb-16">
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-6 text-center lg:text-left">
            Academic Programs
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8 justify-items-center">
            {coursesLoading &&
              Array.from({ length: 4 }).map((_, index) => (
                <div
                  key={`course-skeleton-${index}`}
                  className="w-64 h-80 rounded-lg bg-gray-100 animate-pulse"
                />
              ))}

            {!coursesLoading && featuredCourses.length === 0 && (
              <p className="text-gray-500 col-span-full text-center">
                No courses available at the moment.
              </p>
            )}

            {!coursesLoading &&
              featuredCourses.map((course) => {
                const title = course.title || course.courseName || "Course";
                const subtitle =
                  course.duration || course.category || "Available now";

                return (
                  <Card
                    key={course.id}
                    imageSrc={course.images?.[0] || "/placeholder.svg"}
                    title={title}
                    subtitle={subtitle}
                    href={`/courses/${course.id}`}
                  />
                );
              })}
          </div>
        </div>

        <div className="mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-6 text-center lg:text-left">
            Why <span className="text-blue-700">Vedu</span>?
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 mb-8 max-w-4xl mx-auto lg:mx-0 text-center lg:text-left">
            Vedu combines expert-led instruction, hands-on projects, and global
            industry exposure to make learning meaningful and career-ready. Our
            approach ensures every student gains both the knowledge and
            confidence to succeed.
          </p>

          <div className="flex flex-col lg:flex-row gap-8">
            <div className="flex-1 h-48 lg:h-auto w-full bg-blue-700 rounded-lg flex items-center justify-center text-white font-bold text-xl">
              Join Vedu Today
            </div>

            <div className="flex-1 text-gray-700">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  {leftColumn.map((point, i) => (
                    <div key={i} className="flex items-start gap-3 mb-3">
                      <span className="text-blue-600 font-bold text-xl mt-1.5">
                        •
                      </span>
                      <p className="text-base sm:text-[16px] leading-relaxed">
                        {point}
                      </p>
                    </div>
                  ))}
                </div>

                <div>
                  {rightColumn.map((point, i) => (
                    <div key={i} className="flex items-start gap-3 mb-3">
                      <span className="text-blue-600 font-bold text-xl mt-1.5">
                        •
                      </span>
                      <p className="text-base sm:text-[16px] leading-relaxed">
                        {point}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-2">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-8 text-center">
            Our <span className="text-blue-700">Partners</span>
          </h2>

          {partnersLoading ? (
            <div className="flex gap-6 overflow-hidden max-w-7xl mx-auto px-4">
              {Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className="w-48 h-32 bg-gray-100 rounded-xl animate-pulse shrink-0"
                />
              ))}
            </div>
          ) : partners.length === 0 ? (
            <p className="text-center text-gray-500">No partners available.</p>
          ) : partners.length <= 5 ? (
            <div className="flex flex-wrap justify-center gap-6 max-w-7xl mx-auto px-4">
              {partners.map((partner) => (
                <div
                  key={partner.id}
                  className="flex items-center justify-center w-48 h-32 bg-white border-2 border-gray-200 rounded-xl shadow-sm p-2 hover:shadow-lg hover:border-blue-300 transition-all duration-300 group"
                >
                  <Image
                    src={partner.imageUrl}
                    alt="Partner"
                    width={160}
                    height={80}
                    className="max-w-full max-h-20 object-contain grayscale rounded-xl group-hover:grayscale-0 transition-all duration-300"
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="relative w-full overflow-hidden bg-gray-50 py-8">
              <div className="flex gap-6 animate-scroll">
                {[...partners, ...partners, ...partners].map((partner, i) => (
                  <div
                    key={`${partner.id}-${i}`}
                    className="flex items-center justify-center w-48 h-32 bg-white border-2 border-gray-200 rounded-xl shadow-sm p-2 shrink-0 hover:shadow-lg hover:border-blue-300 transition-all duration-300 group"
                  >
                    <Image
                      src={partner.imageUrl}
                      alt="Partner"
                      width={160}
                      height={80}
                      className="max-w-full max-h-20 object-contain grayscale rounded-xl group-hover:grayscale-0 transition-all duration-300"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default MainSection;
