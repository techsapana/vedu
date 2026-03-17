"use client";

import { DOMAIN } from "@/src/env";
import EditorViewer from "@/src/components/EditorViewer";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useState, useEffect } from "react";
import {
  FaCheck,
  FaArrowRight,
  FaChartLine,
  FaLightbulb,
  FaUserGraduate,
  FaCalendar,
  FaCertificate,
  FaBook,
  FaAward,
} from "react-icons/fa";

interface Diploma {
  id: number;
  diplomaName: string;
  description: string;
  content: string;
  features: string[];
  images: string[];
}

export default function DiplomaProgramPage() {
  const params = useParams();
  const id = params.id as string;

  const [program, setProgram] = useState<Diploma | null>(null);
  const [loading, setLoading] = useState(true);
  const [fullName, setFullName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    async function fetchDiploma() {
      try {
        const res = await fetch(`${DOMAIN}/api/public/diplomas/${id}`);

        const data = await res.json();
        setProgram(data.data);
      } catch (err) {
        console.error("Failed to fetch diploma", err);
      } finally {
        setLoading(false);
      }
    }

    if (id) fetchDiploma();
  }, [id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!fullName.trim() || !phoneNumber.trim() || !program) {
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
          selectionText: `${program.id} - ${program.diplomaName}`,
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
      <div className="min-h-screen bg-white">
        <section className="relative bg-linear-to-r from-[#001a3a] to-[#003366] pt-32 pb-16 md:pt-40 md:pb-24 overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-20 left-10 w-32 h-32 rounded-full border-4 border-white"></div>
            <div className="absolute bottom-20 right-20 w-24 h-24 rounded-full border-4 border-white"></div>
            <div className="absolute top-40 right-40 w-16 h-16 rounded-full bg-white"></div>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid lg:grid-cols-3 gap-12 items-start">
              <div className="lg:col-span-2 space-y-6">
                <div className="flex items-center gap-2">
                  <div className="h-4 w-16 bg-white/20 rounded animate-pulse" />
                  <span className="text-white/50">•</span>
                  <div className="h-4 w-24 bg-white/20 rounded animate-pulse" />
                  <span className="text-white/50">•</span>
                  <div className="h-4 w-28 bg-white/20 rounded animate-pulse" />
                </div>

                <div className="h-8 w-64 bg-white/20 rounded animate-pulse" />

                <div className="space-y-3">
                  <div className="h-12 w-full bg-white/20 rounded animate-pulse" />
                  <div className="h-12 w-5/6 bg-white/20 rounded animate-pulse" />
                </div>

                <div className="h-6 w-4/5 bg-white/20 rounded animate-pulse" />

                <div className="space-y-4 pt-4">
                  {Array.from({ length: 4 }).map((_, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <div className="h-5 w-5 bg-white/20 rounded animate-pulse mt-1" />
                      <div className="flex-1 space-y-2">
                        <div className="h-5 w-48 bg-white/20 rounded animate-pulse" />
                        <div className="h-4 w-full bg-white/20 rounded animate-pulse" />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-4 pt-6">
                  <div className="h-12 w-36 bg-white/20 rounded-lg animate-pulse" />
                  <div className="h-12 w-44 bg-white/20 rounded-lg animate-pulse" />
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-2xl p-8">
                <div className="h-8 w-32 bg-gray-200 rounded animate-pulse mb-6" />
                <div className="space-y-4">
                  <div className="h-12 w-full bg-gray-200 rounded-lg animate-pulse" />
                  <div className="h-28 w-full bg-gray-200 rounded-lg animate-pulse" />
                  <div className="h-12 w-full bg-gray-200 rounded-lg animate-pulse" />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white py-16 md:py-20 border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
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
          </div>
        </section>

        <section className="bg-white py-16 md:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <div className="h-10 w-3/4 bg-gray-200 rounded mb-4 animate-pulse" />
                <div className="h-5 w-1/2 bg-gray-200 rounded mb-8 animate-pulse" />

                <div className="flex gap-4 mb-8 border-b border-gray-200">
                  {Array.from({ length: 4 }).map((_, idx) => (
                    <div
                      key={idx}
                      className="h-12 w-36 bg-gray-200 rounded-t-lg animate-pulse"
                    />
                  ))}
                </div>

                <div className="space-y-4">
                  <div className="h-6 w-1/2 bg-gray-200 rounded animate-pulse" />
                  <div className="h-4 w-full bg-gray-200 rounded animate-pulse" />
                  <div className="h-4 w-11/12 bg-gray-200 rounded animate-pulse" />
                  <div className="h-4 w-10/12 bg-gray-200 rounded animate-pulse" />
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
          </div>
        </section>
      </div>
    );
  }

  if (!program) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-700">Diploma program not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <section className="relative bg-linear-to-r from-[#001a3a] to-[#003366] pt-32 pb-16 md:pt-40 md:pb-24 overflow-hidden">
        {program?.images && program.images[0] && (
          <>
            <Image
              src={program.images[0]}
              alt={program.diplomaName}
              fill
              className="object-cover opacity-20"
            />
            <div className="absolute inset-0 bg-linear-to-r from-[#001a3a]/90 to-[#003366]/90"></div>
          </>
        )}

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-3 gap-12 items-start">
            <div className="lg:col-span-2 space-y-6">
              <nav className="flex items-center gap-2 text-sm text-gray-300">
                <Link href="/" className="hover:text-white transition">
                  Home
                </Link>
                <span>•</span>
                <Link href="#" className="hover:text-white transition">
                  Diploma Programs
                </Link>
                <span>•</span>
                <span className="text-white font-medium">
                  {program?.diplomaName}
                </span>
              </nav>

              <div className="inline-block">
                <span className="bg-green-500 text-white text-sm font-semibold px-4 py-2 rounded">
                  Best International Diploma in Nepal
                </span>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight tracking-tight drop-shadow-[0_6px_20px_rgba(0,0,0,0.45)]">
                {program?.diplomaName}
              </h1>
              <div className="space-y-4 pt-4 rounded-2xl border border-white/20 bg-white/10 backdrop-blur-md p-4 md:p-6 shadow-[0_12px_32px_rgba(0,0,0,0.25)]">
                <p className="inline-block text-base md:text-xl font-semibold bg-linear-to-r from-orange-300 via-yellow-200 to-orange-300 bg-clip-text text-transparent drop-shadow-[0_2px_10px_rgba(255,170,0,0.35)]">
                  Program Description
                </p>

                {program?.description ? (
                  <EditorViewer
                    content={program.description}
                    className="-ml-14 text-base md:text-lg leading-relaxed max-w-full [&_.bn-editor]:text-white! [&_.bn-inline-content]:text-white! [&_.bn-block-content]:text-white! [&_.bn-block-content_*]:text-white!"
                  />
                ) : (
                  <p className="text-white text-base md:text-lg leading-relaxed">
                    Universally Applicable Course: Start Here and Complete it
                    From Any Place of The World
                  </p>
                )}
              </div>

              <div className="flex flex-wrap gap-4 pt-6">
                <button className="bg-orange-500 text-white font-semibold px-8 py-3 rounded-lg transition">
                  Interested ?
                </button>
                <button
                  onClick={() => {
                    document
                      .getElementById("enroll")
                      ?.scrollIntoView({ behavior: "smooth", block: "start" });
                  }}
                  className="bg-blue-600 cursor-pointer hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-lg transition flex items-center gap-2"
                >
                  Admission Now
                  <FaArrowRight />
                </button>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-2xl p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 border-b-4 border-red-500 pb-3 inline-block">
                Join Us
              </h2>

              <form id="enroll" onSubmit={handleSubmit} className="space-y-4 scroll-mt-30">
                <input
                  type="text"
                  placeholder="Your Name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full px-4 py-3 border placeholder-gray-300 text-black border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                  required
                />
                <input
                  type="tel"
                  placeholder="Phone Number"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  className="w-full px-4 py-3 border placeholder-gray-300 text-black border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                  required
                />
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-orange-500 hover:bg-orange-600 disabled:bg-gray-400 text-white font-semibold py-3 rounded-lg transition"
                >
                  {submitting ? "Submitting..." : "Submit Enrollment"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 md:py-20 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white border-2 border-gray-200 rounded-xl p-8 text-center hover:shadow-lg transition">
              <div className="w-16 h-16 bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaChartLine className="text-white text-2xl" />
              </div>
              <h3 className="text-4xl font-bold text-blue-900 mb-2">568</h3>
              <p className="text-gray-600 font-medium">Happy Students</p>
            </div>

            <div className="bg-white border-2 border-gray-200 rounded-xl p-8 text-center hover:shadow-lg transition">
              <div className="w-16 h-16 bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaLightbulb className="text-white text-2xl" />
              </div>
              <h3 className="text-4xl font-bold text-blue-900 mb-2">329</h3>
              <p className="text-gray-600 font-medium">Workshops every month</p>
            </div>

            <div className="bg-white border-2 border-gray-200 rounded-xl p-8 text-center hover:shadow-lg transition">
              <div className="w-16 h-16 bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaUserGraduate className="text-white text-2xl" />
              </div>
              <h3 className="text-4xl font-bold text-blue-900 mb-2">356</h3>
              <p className="text-gray-600 font-medium">Professionals trained</p>
            </div>
          </div>
        </div>
      </section>

      {/* Program Details Section */}
      <section className="bg-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Content */}
            <div className="lg:col-span-2 space-y-8">
              <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">
                Master {program?.diplomaName}
              </h2>
              <EditorViewer content={program?.content} className="-ml-14" />

              <div className="bg-white border border-gray-200 rounded-xl p-6 md:p-8 shadow-sm">
                <h3 className="text-2xl font-bold text-blue-900 mb-6">
                  Program Features
                </h3>
                {program?.features && program.features.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {program.features.map((feature, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-3 bg-gray-50 p-4 rounded-lg"
                      >
                        <FaCheck className="text-green-500 mt-1 shrink-0" />
                        <p className="text-gray-700">{feature}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-700">
                    Detailed Features information will be available soon.
                  </p>
                )}
              </div>

              <div className="bg-blue-50 border border-blue-100 rounded-xl p-6 md:p-8">
                <h4 className="text-xl font-bold text-blue-900 mb-4">
                  Why Choose This Program?
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600 mt-1">•</span>
                    <span className="text-gray-700">
                      International Certification
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600 mt-1">•</span>
                    <span className="text-gray-700">Soft skill training</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600 mt-1">•</span>
                    <span className="text-gray-700">
                      Project-Based Learning
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600 mt-1">•</span>
                    <span className="text-gray-700">
                      Industry collaboration for internships
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600 mt-1">•</span>
                    <span className="text-gray-700">
                      Network building with 2000+ professionals
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600 mt-1">•</span>
                    <span className="text-gray-700">
                      Industry-ready practical skills
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-white border border-gray-200 rounded-xl p-6 space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center shrink-0">
                    <FaCalendar className="text-orange-500 text-xl" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">
                      Flexible Duration
                    </h4>
                    <p className="text-gray-600">3 Months</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center shrink-0">
                    <FaCertificate className="text-orange-500 text-xl" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Certification</h4>
                    <p className="text-gray-600 text-sm">
                      {program?.diplomaName}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center shrink-0">
                    <FaBook className="text-orange-500 text-xl" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Learning</h4>
                    <p className="text-gray-600">Hybrid</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center shrink-0">
                    <FaAward className="text-orange-500 text-xl" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Awarding Body</h4>
                    <p className="text-gray-600 text-sm">
                      Scottish Qualifications Authority
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4 text-center">
            Tools & Technologies Covered
          </h2>
          <p className="text-gray-600 text-center mb-12 max-w-3xl mx-auto">
            Master industry-standard tools and cutting-edge technologies used by
            leading companies worldwide
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
            {[
              { name: "Python", icon: "/file.svg" },
              { name: "JavaScript", icon: "/globe.svg" },
              { name: "React", icon: "/next.svg" },
              { name: "Node.js", icon: "/vercel.svg" },
              { name: "Django", icon: "/window.svg" },
              { name: "Flutter", icon: "/file.svg" },
              { name: "MongoDB", icon: "/globe.svg" },
              { name: "PostgreSQL", icon: "/next.svg" },
              { name: "Git", icon: "/vercel.svg" },
              { name: "Docker", icon: "/window.svg" },
              { name: "AWS", icon: "/file.svg" },
              { name: "VS Code", icon: "/globe.svg" },
            ].map((tool, index) => (
              <div
                key={index}
                className="bg-white border border-gray-200 rounded-xl p-6 flex flex-col items-center justify-center hover:shadow-lg transition group"
              >
                <div className="w-16 h-16 mb-3 flex items-center justify-center">
                  <Image
                    src={tool.icon}
                    alt={tool.name}
                    width={64}
                    height={64}
                    className="object-contain group-hover:scale-110 transition"
                  />
                </div>
                <p className="text-gray-700 font-semibold text-center">
                  {tool.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section> */}

      <section className="bg-white pb-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-12 text-center">
            Industry Project
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-md hover:shadow-xl transition group">
              <div className="relative h-64 bg-gray-100 overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800&q=80"
                  alt="Blogging Platform"
                  fill
                  className="object-cover group-hover:scale-105 transition"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-blue-900 mb-3">
                  Blogging Platform
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Develop a blogging platform where users can create, manage,
                  and share their blogs. The platform will include user
                  registration, blog creation and editing, comment management,
                  and social sharing. It will also feature responsive design for
                  optimal viewing on various devices.
                </p>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-md hover:shadow-xl transition group">
              <div className="relative h-64 bg-blue-100 overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80"
                  alt="Customer Relationship Management System"
                  fill
                  className="object-cover group-hover:scale-105 transition"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-blue-900 mb-3">
                  Customer Relationship Management (CRM) System
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Create a CRM system to help businesses manage their
                  interactions with customers. The system will include contact
                  management, sales pipeline tracking, and reporting. It will
                  also feature task management and reminders for follow-ups.
                </p>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-md hover:shadow-xl transition group">
              <div className="relative h-64 bg-green-50 overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80"
                  alt="Online Marketplace"
                  fill
                  className="object-cover group-hover:scale-105 transition"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-blue-900 mb-3">
                  Online Marketplace
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Develop an online marketplace platform where users can buy and
                  sell products. The platform will include user registration,
                  product listing, shopping cart, and payment processing.
                  Sellers can manage their inventory, orders, and customer
                  reviews.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-16 md:py-20 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl border border-gray-200 p-6 md:p-10 shadow-sm">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-6">
              Main Content
            </h2>
            {program?.content ? (
              <EditorViewer
                content={program.content}
                className="text-gray-700 prose prose-blue max-w-none"
              />
            ) : (
              <p className="text-gray-700">
                Main course content will be available soon.
              </p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
