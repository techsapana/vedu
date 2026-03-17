"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import ArticleCard from "./ArticleCard";
import { DOMAIN } from "@/src/env";

interface Blog {
  id: number;
  title: string;
  description: string;
  images: string[];
  createdAt: string;
}

const API_URL = `${DOMAIN}/api/public/blogs`;

export default function BlogsSection() {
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

  if (loading) {
    return <p className="text-center py-10">Loading blogs...</p>;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {blogs.slice(0, 6).map((blog) => (
        <ArticleCard
          key={blog.id}
          title={blog.title}
          description={blog.description}
          imageSrc={blog.images?.[0]}
          href={`/blogs/${blog.id}`}
        />
      ))}
    </div>
  );
}
