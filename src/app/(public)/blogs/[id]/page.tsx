"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import axios from "axios";
import Image from "next/image";
import Link from "next/link";
import { DOMAIN } from "@/src/env";
import EditorViewer from "@/src/components/EditorViewer";

interface Blog {
  id: number;
  title: string;
  description: string;
  content: string;
  images: string[];
  createdAt: string;
  updatedAt: string;
}

export default function BlogPage() {
  const params = useParams();
  const router = useRouter();
  const { id } = params;

  const [blog, setBlog] = useState<Blog | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    const fetchBlog = async () => {
      try {
        const res = await axios.get(`${DOMAIN}/api/public/blogs/${id}`);
        setBlog(res.data.data);
      } catch (err) {
        console.error("Failed to fetch blog", err);
        setBlog(null);
      }
      setLoading(false);
    };

    fetchBlog();
  }, [id]);

  /* ================= LOADING ================= */

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 pt-24 md:pt-28 pb-16 animate-pulse">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back button skeleton */}
          <div className="h-4 w-32 bg-gray-300 rounded mb-6" />

          {/* Title skeleton */}
          <div className="h-10 w-3/4 bg-gray-300 rounded mb-4" />

          {/* Date skeleton */}
          <div className="h-4 w-40 bg-gray-300 rounded mb-6" />

          {/* Image skeleton */}
          <div className="w-full h-72 md:h-96 bg-gray-300 rounded-xl mb-8" />

          {/* Description skeleton */}
          <div className="space-y-3 mb-6">
            <div className="h-4 bg-gray-300 rounded w-full" />
            <div className="h-4 bg-gray-300 rounded w-5/6" />
          </div>

          {/* Content skeleton */}
          <div className="space-y-4">
            <div className="h-4 bg-gray-300 rounded w-full" />
            <div className="h-4 bg-gray-300 rounded w-full" />
            <div className="h-4 bg-gray-300 rounded w-5/6" />
            <div className="h-4 bg-gray-300 rounded w-4/6" />
            <div className="h-4 bg-gray-300 rounded w-full" />
          </div>
        </div>
      </div>
    );
  }

  /* ================= NOT FOUND ================= */

  if (!blog) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-white pt-24 md:pt-28">
        <h1 className="text-3xl font-bold text-red-500 mb-4">Blog not found</h1>
        <button
          onClick={() => router.push("/blogs")}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg"
        >
          Go Back to Blogs
        </button>
      </div>
    );
  }

  /* ================= PAGE ================= */

  return (
    <div className="min-h-screen bg-gray-50 pt-24 md:pt-28 pb-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back */}
        <Link
          href="/blogs"
          className="text-blue-600 hover:underline mb-6 inline-block"
        >
          &larr; Back to Blogs
        </Link>

        {/* Title */}
        <h1 className="text-4xl font-bold text-gray-900 mb-4">{blog.title}</h1>

        {/* Date */}
        <p className="text-sm text-gray-500 mb-6">
          {new Date(blog.createdAt).toLocaleDateString()}
        </p>

        {/* Image */}
        {blog.images?.length > 0 && (
          <div className="relative w-full h-72 md:h-96 mb-8 rounded-xl overflow-hidden">
            <Image
              src={blog.images[0]}
              alt={blog.title}
              fill
              className="object-cover"
            />
          </div>
        )}

        {/* Description */}
        {blog.description && (
          <p className="text-lg text-gray-700 mb-6">{blog.description}</p>
        )}

        {/* Content */}
        <div className="prose max-w-none text-gray-800">
          <EditorViewer
            content={blog?.content || ""}
            className="text-gray-700 -ml-14"
          />
        </div>
      </div>
    </div>
  );
}
