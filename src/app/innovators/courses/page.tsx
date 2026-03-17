import Image from "next/image";
import Link from "next/link";
import { fetchVeduCourses } from "../components/fetchVeduCourses";

const InnovatorsCoursesPage = async () => {
  const courses = await fetchVeduCourses();

  return (
    <div className="min-h-screen bg-gray-50 pt-28 pb-16 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between gap-4 mb-10 flex-wrap">
          <h1 className="text-4xl font-bold text-black">All Vedu Courses</h1>
          <Link
            href="/innovators"
            className="inline-flex items-center bg-white border border-gray-300 text-gray-700 px-5 py-2.5 rounded-lg font-semibold hover:bg-gray-100 transition"
          >
            Back to Innovators
          </Link>
        </div>

        {courses.length === 0 ? (
          <p className="text-gray-600 text-lg">
            No courses available right now.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {courses.map((course) => (
              <div
                key={course.id}
                className="bg-white rounded-xl cursor-pointer shadow-lg overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <Link href={`/innovators/courses/${course.id}`}>
                  <div className="relative h-52 cursor-pointer bg-gray-100">
                    <Image
                      src={course.images?.[0] || "/vedu.png"}
                      alt={course.courseName}
                      fill
                      className="object-cover group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <h2 className="text-2xl font-bold text-black line-clamp-2 group-hover:text-blue-700 transition-colors">
                      {course.courseName}
                    </h2>
                    <p className="text-gray-600 mt-3 line-clamp-3">
                      {course.features?.join(" • ") ||
                        "Industry-focused practical training"}
                    </p>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default InnovatorsCoursesPage;
