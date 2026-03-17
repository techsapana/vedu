"use client";

import { DOMAIN } from "@/src/env";
import EditorViewer from "@/src/components/EditorViewer";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useState, useEffect } from "react";
import {
  FaCheck,
  FaChartLine,
  FaLightbulb,
  FaUserGraduate,
  FaCalendar,
  FaCertificate,
  FaBook,
  FaAward,
} from "react-icons/fa";
import { MdOutlineDescription, MdReviews } from "react-icons/md";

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

export default function CoursePage() {
  const params = useParams();
  const id = params.id as string;

  const [course, setCourse] = useState<Course | null>(null);
  const [loading, setLoading] = useState(true);
  const [fullName, setFullName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!id) return;

    const fetchCourse = async () => {
      try {
        const res = await fetch(`${DOMAIN}/api/public/courses/${id}`);
        const json = await res.json();
        setCourse(json.data);
      } catch (error) {
        console.error("Failed to load course", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCourse();
  }, [id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!fullName.trim() || !phoneNumber.trim() || !course) {
      alert("Please fill in all fields");
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch(`${DOMAIN}/api/enrollments/submit`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fullName,
          phoneNumber,
          selectionText: `${course.id} - ${course.courseName}`,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        alert("Enrollment submitted successfully!");
        setFullName("");
        setPhoneNumber("");
      } else {
        alert(data.message || "Failed to submit enrollment");
      }
    } catch (error) {
      console.error("Error submitting enrollment:", error);
      alert("An error occurred while submitting your enrollment");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <section className="relative bg-blue-900 text-white pt-28 pb-16 md:pt-36 md:pb-24 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-3 gap-12 items-start">
            <div className="lg:col-span-2 space-y-6">
              <div className="flex items-center gap-2">
                <div className="h-4 w-16 bg-blue-800 rounded animate-pulse" />
                <span>•</span>
                <div className="h-4 w-20 bg-blue-800 rounded animate-pulse" />
                <span>•</span>
                <div className="h-4 w-24 bg-blue-800 rounded animate-pulse" />
              </div>

              <div className="h-8 w-40 bg-blue-800 rounded animate-pulse" />

              <div className="space-y-3">
                <div className="h-12 w-full bg-blue-800 rounded animate-pulse" />
                <div className="h-12 w-5/6 bg-blue-800 rounded animate-pulse" />
              </div>

              <div className="h-6 w-4/5 bg-blue-800 rounded animate-pulse" />

              <div className="space-y-4 pt-4">
                {Array.from({ length: 4 }).map((_, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <div className="h-5 w-5 bg-blue-800 rounded animate-pulse mt-1" />
                    <div className="flex-1 space-y-2">
                      <div className="h-5 w-48 bg-blue-800 rounded animate-pulse" />
                      <div className="h-4 w-full bg-blue-800 rounded animate-pulse" />
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-6">
                <div className="h-12 w-36 bg-blue-800 rounded-lg animate-pulse" />
              </div>
            </div>

            <div className="bg-white text-gray-700 rounded-xl shadow-2xl p-8">
              <div className="h-8 w-32 bg-gray-200 rounded animate-pulse mb-6" />
              <div className="space-y-4">
                {Array.from({ length: 4 }).map((_, idx) => (
                  <div
                    key={idx}
                    className={`h-${idx === 3 ? "20" : "12"} w-full bg-gray-200 rounded-lg animate-pulse`}
                  />
                ))}
                <div className="h-12 w-full bg-gray-200 rounded-lg animate-pulse" />
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-20 border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
            {Array.from({ length: 3 }).map((_, idx) => (
              <div
                key={idx}
                className="bg-white border-2 border-gray-200 rounded-xl p-8 text-center"
              >
                <div className="w-16 h-16 bg-gray-200 rounded-full mx-auto mb-4 animate-pulse" />
                <div className="h-10 w-24 bg-gray-200 rounded mx-auto mb-2 animate-pulse" />
                <div className="h-5 w-32 bg-gray-200 rounded mx-auto animate-pulse" />
              </div>
            ))}
          </div>
        </section>

        <section className="py-16 md:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="h-10 w-3/4 bg-gray-200 rounded mb-4 animate-pulse" />

              <div className="flex gap-4 mb-8 border-b border-gray-200">
                {Array.from({ length: 3 }).map((_, idx) => (
                  <div
                    key={idx}
                    className="h-12 w-32 bg-gray-200 rounded-t-lg animate-pulse"
                  />
                ))}
              </div>

              <div className="bg-white p-6 rounded-lg shadow-sm space-y-4">
                <div className="h-4 w-full bg-gray-200 rounded animate-pulse" />
                <div className="h-4 w-11/12 bg-gray-200 rounded animate-pulse" />
                <div className="h-4 w-10/12 bg-gray-200 rounded animate-pulse" />
                <div className="h-4 w-full bg-gray-200 rounded animate-pulse" />
                <div className="h-4 w-9/12 bg-gray-200 rounded animate-pulse" />
              </div>
            </div>

            <div className="space-y-6">
              {Array.from({ length: 4 }).map((_, idx) => (
                <div
                  key={idx}
                  className="bg-white p-6 rounded-xl border border-gray-200 flex items-start gap-4"
                >
                  <div className="w-12 h-12 bg-gray-200 rounded-lg animate-pulse" />
                  <div className="flex-1 space-y-2">
                    <div className="h-5 w-24 bg-gray-200 rounded animate-pulse" />
                    <div className="h-4 w-32 bg-gray-200 rounded animate-pulse" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Course not found
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 text-gray-700">
      <section
        className="relative text-white pt-28 pb-16 md:pt-36 md:pb-24 px-4 sm:px-6 lg:px-8 bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(rgba(30, 58, 138, 0.85), rgba(30, 58, 138, 0.85)), url(${course.images?.[0] || "/placeholder.svg"})`,
        }}
      >
        <div className="max-w-7xl mx-auto grid lg:grid-cols-3 gap-12 items-start">
          <div className="lg:col-span-2 space-y-6">
            <nav className="flex items-center gap-2 text-sm text-gray-200">
              <Link href="/" className="hover:text-white transition">
                Home
              </Link>
              <span>•</span>
              <Link href="/#courses" className="hover:text-white transition">
                Courses
              </Link>
              <span>•</span>
              <span className="font-medium">{course.courseName}</span>
            </nav>

            <span className="inline-block bg-orange-500 text-white text-sm font-semibold px-4 py-2 rounded">
              Professional Course
            </span>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight drop-shadow-[0_6px_20px_rgba(0,0,0,0.45)]">
              {course.courseName}
            </h1>

            <div className="space-y-4 pt-4 rounded-2xl border border-white/20 bg-white/10 backdrop-blur-md p-4 md:p-6 shadow-[0_12px_32px_rgba(0,0,0,0.25)]">
              <p className="inline-block text-base md:text-xl font-semibold bg-linear-to-r from-orange-300 via-yellow-200 to-orange-300 bg-clip-text text-transparent drop-shadow-[0_2px_10px_rgba(255,170,0,0.35)]">
                Course Description
              </p>

              {course.description ? (
                <EditorViewer
                  content={course.description}
                  className="text-base -ml-14 md:text-lg leading-relaxed max-w-full [&_.bn-editor]:text-white! [&_.bn-inline-content]:text-white! [&_.bn-block-content]:text-white! [&_.bn-block-content_*]:text-white!"
                />
              ) : (
                <p className="text-white text-base md:text-lg leading-relaxed">
                  Learn {course.courseName} from Scratch to Industry-Ready
                  Expertise
                </p>
              )}
            </div>

            <div className="flex flex-wrap gap-4 pt-6">
              <button className="cursor-pointer bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-3 rounded-lg transition">
                Enroll Now
              </button>
            </div>
          </div>

          <div className="bg-white text-gray-700 rounded-xl shadow-2xl p-8">
            <h2 className="text-2xl font-bold mb-6 border-b-4 border-orange-500 pb-3 inline-block">
              Enroll Now
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                placeholder="Your Name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                required
              />
              <input
                type="tel"
                placeholder="Phone Number"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                required
              />
              <button
                type="submit"
                disabled={submitting}
                className="w-full cursor-pointer bg-orange-500 hover:bg-orange-600 disabled:bg-gray-400 text-white font-semibold py-3 rounded-lg transition"
              >
                {submitting ? "Submitting..." : "Submit Enrollment"}
              </button>
            </form>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: FaChartLine, value: "1200+", label: "Students Enrolled" },
            { icon: FaLightbulb, value: "50+", label: "Practical Projects" },
            { icon: FaUserGraduate, value: "95%", label: "Placement Rate" },
          ].map((stat, idx) => (
            <div
              key={idx}
              className="bg-white border-2 border-gray-200 rounded-xl p-8 text-center hover:shadow-lg transition"
            >
              <div className="w-16 h-16 bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <stat.icon className="text-white text-2xl" />
              </div>
              <h3 className="text-4xl font-bold text-blue-900 mb-2">
                {stat.value}
              </h3>
              <p className="font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">
              Master {course.courseName} from Scratch
            </h2>

            <div className="bg-white p-6 rounded-lg shadow-sm max-h-144 overflow-y-auto space-y-8">
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-blue-900 flex items-center gap-2">
                  <MdOutlineDescription className="text-3xl" />
                  Description
                </h3>
                {course.description ? (
                  <EditorViewer
                    content={course.content}
                    className="text-gray-700 -ml-14 leading-relaxed max-w-full"
                  />
                ) : (
                  <p className="text-gray-700">
                    This {course.courseName} course covers everything from
                    beginner to advanced, with hands-on projects and
                    career-ready skills.
                  </p>
                )}
              </div>

              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-blue-900 flex items-center gap-2">
                  <FaBook className="text-2xl" /> Curriculum
                </h3>
                {course.features && course.features.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {course.features.map((feature, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-3 bg-gray-50 p-3 rounded-lg"
                      >
                        <FaCheck className="text-green-500 mt-1" />
                        <p className="text-gray-700">{feature}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-600">
                    Curriculum details will be available soon.
                  </p>
                )}
              </div>

              <div className="space-y-3">
                <h3 className="text-2xl flex items-center gap-2 font-bold text-blue-900">
                  <MdReviews className="text-3xl" /> Reviews
                </h3>
                <p className="text-gray-600">
                  Student reviews will be displayed here.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            {[
              { icon: FaCalendar, title: "Duration", value: "3-4 Months" },
              {
                icon: FaCertificate,
                title: "Certification",
                value: "Industry-Recognized Certificate",
              },
              { icon: FaBook, title: "Mode", value: "Online & Offline" },
              { icon: FaAward, title: "Level", value: "Beginner to Advanced" },
            ].map((info, idx) => (
              <div
                key={idx}
                className="bg-white p-6 rounded-xl border border-gray-200 flex items-start gap-4"
              >
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                  <info.icon className="text-orange-500 text-xl" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">{info.title}</h4>
                  <p className="text-gray-600 text-sm">{info.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
