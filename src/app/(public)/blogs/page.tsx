"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import Image from "next/image";
import Link from "next/link";
import { DOMAIN } from "@/src/env";

interface Blog {
  id: number;
  title: string;
  description: string;
  content: string;
  images: string[];
  createdAt: string;
}

const API_URL = `${DOMAIN}/api/public/blogs`;

export default function BlogsPage() {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const res = await axios.get(API_URL);
        setBlogs(res.data.data);
      } catch (err) {
        console.error("Failed to fetch blogs", err);
      }
      setLoading(false);
    };

    fetchBlogs();
  }, []);

  return (
    <div className="min-h-screen bg-white pt-24 md:pt-28 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-blue-900">
            Our Blog
          </h1>
          <p className="text-gray-700 mt-4 max-w-2xl mx-auto">
            Explore articles, guides, and insights from Vedu Innovators.
          </p>
        </div>

        {/* Loading */}
        {loading ? (
          <p className="text-center py-10 text-gray-600">Loading blogs...</p>
        ) : blogs.length === 0 ? (
          <p className="text-center py-10 text-gray-600">
            No blogs available yet.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogs.map((blog) => (
              <Link
                key={blog.id}
                href={`/blogs/${blog.id}`}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition duration-300"
              >
                {/* Image */}
                <div className="relative h-48 bg-gray-100">
                  {blog.images?.[0] ? (
                    <Image
                      src={blog.images[0]}
                      alt={blog.title}
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-gray-200" />
                  )}
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2">
                    {blog.title}
                  </h3>

                  <p className="text-gray-500 text-sm mb-3">
                    {new Date(blog.createdAt).toLocaleDateString()}
                  </p>

                  <p className="text-gray-700 line-clamp-3">
                    {blog.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
