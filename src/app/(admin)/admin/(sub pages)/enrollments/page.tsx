"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import Cookies from "js-cookie";
import { DOMAIN } from "@/src/env";

interface Enrollment {
  id: number;
  fullName: string;
  phoneNumber: string;
  selectionText: string;
  submittedAt: string;
}

const API_URL = `${DOMAIN}/api/enrollments/all`;

export default function AdminEnrollments() {
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchEnrollments = async () => {
    setLoading(true);
    setError("");
    try {
      const token = Cookies.get("adminToken");

      const res = await axios.get(API_URL, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setEnrollments(res.data);
    } catch (err) {
      console.error(err);
      setError("Failed to load enrollments");
    }
    setLoading(false);
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchEnrollments();
  }, []);

  return (
    <div className="min-h-screen bg-white text-black p-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">Enrollments</h1>

        {error && (
          <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-md">
            {error}
          </div>
        )}

        <h2 className="text-2xl font-bold mb-4">
          All Enrollments ({enrollments.length})
        </h2>

        {loading ? (
          <div className="text-center py-8">
            <p className="text-gray-600">Loading enrollments...</p>
          </div>
        ) : enrollments.length === 0 ? (
          <div className="text-center py-8 bg-gray-100 rounded-lg">
            <p className="text-gray-600">No enrollments yet.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {enrollments.map((e) => (
              <div
                key={e.id}
                className="border-2 border-gray-300 p-5 rounded-lg bg-white shadow-sm hover:shadow-md transition"
              >
                <h3 className="font-bold text-lg mb-1">{e.fullName}</h3>

                <p className="text-sm text-gray-700 mb-1">📞 {e.phoneNumber}</p>

                <p className="text-black mb-2">
                  <span className="font-semibold">Selected:</span>{" "}
                  {e.selectionText}
                </p>

                <p className="text-xs text-gray-500">
                  Submitted at: {new Date(e.submittedAt).toLocaleString()}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
