"use client";

import Link from "next/link";

export default function NotFoundPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4">
      <h1 className="text-6xl md:text-8xl font-bold text-red-500 mb-6">404</h1>
      <h2 className="text-2xl md:text-3xl font-semibold mb-4 text-gray-800">
        Page Not Found
      </h2>
      <p className="text-gray-600 mb-8 text-center max-w-md">
        The page you are looking for does not exist or has been moved. Try going
        back to the homepage.
      </p>
      <Link
        href="/"
        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition"
      >
        Go to Homepage
      </Link>
    </div>
  );
}
