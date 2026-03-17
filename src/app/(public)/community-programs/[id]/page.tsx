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
  FaCalendar,
  FaUsers,
  FaLightbulb,
} from "react-icons/fa";

interface CommunityProgram {
  id: number;
  programName: string;
  description: string;
  content: string;
  features: string[];
  images: string[];
}

export default function CommunityProgramPage() {
  const params = useParams();
  const id = params.id as string;

  const [program, setProgram] = useState<CommunityProgram | null>(null);
  const [loading, setLoading] = useState(true);
  const [fullName, setFullName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    async function fetchProgram() {
      try {
        const res = await fetch(
          `${DOMAIN}/api/public/community-programs/${id}`,
        );
        const data = await res.json();
        setProgram(data.data);
      } catch (err) {
        console.error("Failed to fetch community program", err);
      } finally {
        setLoading(false);
      }
    }

    if (id) fetchProgram();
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
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          phoneNumber,
          selectionText: `${program.id} - ${program.programName}`,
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
        {/* Hero Skeleton */}
        <section className="relative bg-linear-to-r from-[#001a3a] to-[#003366] pt-32 pb-16 md:pt-40 md:pb-24 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid lg:grid-cols-3 gap-12 items-start">
              <div className="lg:col-span-2 space-y-6">
                <div className="h-8 w-64 bg-white/20 rounded animate-pulse" />
                <div className="h-12 w-full bg-white/20 rounded animate-pulse" />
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

        {/* Features Skeleton */}
        <section className="bg-white py-16 md:py-20">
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

        {/* Enrollment Form Skeleton */}
        <section className="bg-white py-16 md:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-6">
                <div className="h-6 w-1/2 bg-gray-200 rounded animate-pulse" />
                <div className="h-4 w-3/4 bg-gray-200 rounded animate-pulse" />
                <div className="space-y-4 pt-6">
                  {Array.from({ length: 6 }).map((_, idx) => (
                    <div
                      key={idx}
                      className="h-4 w-full bg-gray-200 rounded animate-pulse"
                    />
                  ))}
                </div>
              </div>
              <div className="bg-white border border-gray-200 rounded-xl p-6 space-y-4">
                <div className="h-12 w-full bg-gray-200 rounded animate-pulse" />
                <div className="h-12 w-full bg-gray-200 rounded animate-pulse" />
                <div className="h-12 w-full bg-gray-200 rounded animate-pulse" />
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
        <p className="text-gray-700">Community program not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-linear-to-r from-[#001a3a] to-[#003366] pt-32 pb-16 md:pt-40 md:pb-24 overflow-hidden">
        {program.images && program.images[0] && (
          <>
            <Image
              src={program.images[0]}
              alt={program.programName}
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
                  Community Programs
                </Link>
                <span>•</span>
                <span className="text-white font-medium">
                  {program.programName}
                </span>
              </nav>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
                {program.programName}
              </h1>

              <div className="space-y-4 pt-4 -ml-4 rounded-2xl border border-white/20 bg-white/10 backdrop-blur-md p-4 md:p-6 shadow-[0_12px_32px_rgba(0,0,0,0.25)]">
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
                <button className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-3 rounded-lg transition">
                  Interested ?
                </button>
                <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-lg transition flex items-center gap-2">
                  Register Now
                  <FaArrowRight />
                </button>
              </div>
            </div>

            {/* Enrollment Form */}
            <div className="bg-white rounded-xl shadow-2xl p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 border-b-4 border-red-500 pb-3 inline-block">
                Join Us
              </h2>

              <form onSubmit={handleSubmit} className="space-y-4">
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

      {/* Program Details */}
      <section className="bg-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">
                About {program.programName}
              </h2>
              <EditorViewer
                content={program.content}
                className="text-gray-700 -ml-14"
              />

              <div className="mt-8">
                <h3 className="text-2xl font-bold text-blue-900 mb-4">
                  Program Features
                </h3>
                {program.features && program.features.length > 0 ? (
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
                    Features information will be available soon.
                  </p>
                )}
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-white border border-gray-200 rounded-xl p-6 space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center shrink-0">
                    <FaCalendar className="text-blue-500 text-xl" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">
                      Program Duration
                    </h4>
                    <p className="text-gray-600">Varies</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center shrink-0">
                    <FaUsers className="text-blue-500 text-xl" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Target Audience</h4>
                    <p className="text-gray-600">Students, Professionals</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center shrink-0">
                    <FaLightbulb className="text-blue-500 text-xl" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Learning Mode</h4>
                    <p className="text-gray-600">Workshops / Online / Hybrid</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
