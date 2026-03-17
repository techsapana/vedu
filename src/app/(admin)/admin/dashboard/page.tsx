"use client";

import Link from "next/link";

export default function AdminDashboard() {
  // Main Vedu Dashboard Items
  const veduDashboardItems = [
    {
      title: "Manage Diplomas",
      description: "Add, edit, or delete diploma programs",
      icon: "🎓",
      href: "/admin/diplomas",
      color: "bg-blue-500",
    },
    {
      title: "Manage Community Programs",
      description: "Add, edit, or delete community programs",
      icon: "📋",
      href: "/admin/community-programs",
      color: "bg-blue-500",
    },
    {
      title: "Manage Categories",
      description: "Create, edit, or remove course categories",
      icon: "📂",
      href: "/admin/categories",
      color: "bg-purple-500",
    },
    {
      title: "Manage Courses",
      description: "Add, edit, or delete course information",
      icon: "📚",
      href: "/admin/courses",
      color: "bg-green-500",
    },
    {
      title: "Manage Blogs",
      description: "Create, edit, or remove blog posts",
      icon: "📝",
      href: "/admin/blogs",
      color: "bg-purple-500",
    },
    {
      title: "Manage Partners",
      description: "Add, edit, or remove trusted partners",
      icon: "🤝",
      href: "/admin/partners",
      color: "bg-green-500",
    },
    {
      title: "Manage Enrollments",
      description: "View and manage student course enrollments",
      icon: "📝",
      href: "/admin/enrollments",
      color: "bg-blue-500",
    },
  ];

  // Innovators Dashboard Items
  const veduInnovatorsDashboardItems = [
    {
      title: "Innovator Teams",
      description: "View and manage innovator teams",
      icon: "👩‍💻",
      href: "/admin/innovators/teams",
      color: "bg-pink-500",
    },
    {
      title: "Innovator Courses",
      description: "Approve and manage innovator courses",
      icon: "📂",
      href: "/admin/innovators/courses",
      color: "bg-orange-500",
    },
    {
      title: "Innovator Projects",
      description: "Manage innovator projects",
      icon: "📝",
      href: "/admin/innovators/projects",
      color: "bg-teal-500",
    },
  ];

  // Helper function to render a dashboard section
  const renderDashboard = (items: typeof veduDashboardItems) => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {items.map((item) => (
        <Link key={item.href} href={item.href}>
          <div className="h-full bg-white border-2 border-gray-300 rounded-lg p-6 hover:shadow-lg hover:border-blue-500 transition cursor-pointer transform hover:scale-105">
            <div
              className={`${item.color} text-white text-4xl w-12 h-12 rounded-lg flex items-center justify-center mb-4`}
            >
              {item.icon}
            </div>
            <h3 className="text-xl font-bold text-black mb-2">{item.title}</h3>
            <p className="text-gray-600 text-sm">{item.description}</p>
            <div className="mt-4 text-blue-600 font-semibold text-sm">
              Go to Panel →
            </div>
          </div>
        </Link>
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-white text-black">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Vedu Dashboard Section */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-black mb-6">
            Vedu Admin Panels
          </h2>
          {renderDashboard(veduDashboardItems)}
        </div>

        {/* Innovators Dashboard Section */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-black mb-6">
            Vedu Innovators Admin
          </h2>
          {renderDashboard(veduInnovatorsDashboardItems)}
        </div>
      </div>
    </div>
  );
}
