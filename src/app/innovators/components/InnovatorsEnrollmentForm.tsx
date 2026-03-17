"use client";

import { DOMAIN } from "@/src/env";
import { useState } from "react";

interface InnovatorsEnrollmentFormProps {
  courseId: number;
  courseName: string;
}

export default function InnovatorsEnrollmentForm({
  courseId,
  courseName,
}: InnovatorsEnrollmentFormProps) {
  const [fullName, setFullName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!fullName.trim() || !phoneNumber.trim()) {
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
          selectionText: `${courseId} - ${courseName}`,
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

  return (
    <form id="enroll" onSubmit={handleSubmit} className="space-y-4">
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
        className="w-full cursor-pointer bg-blue-700 hover:bg-blue-800 disabled:bg-gray-400 text-white font-semibold py-3 rounded-lg transition"
      >
        {submitting ? "Submitting..." : "Submit Enrollment"}
      </button>
    </form>
  );
}
