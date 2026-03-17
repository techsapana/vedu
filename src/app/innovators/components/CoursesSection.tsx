import Image from "next/image";
import Link from "next/link";
import { fetchVeduCourses } from "./fetchVeduCourses";

const CoursesSection = async () => {
  const courses = await fetchVeduCourses();
  const previewCourses = courses.slice(0, 4);

  return (
    <section id="courses" className="py-20 px-6 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between gap-4 mb-12 flex-wrap">
          <h2 className="text-4xl font-bold">Explore Top Courses</h2>
          <Link
            href="/innovators/courses"
            className="inline-flex items-center bg-blue-600 text-white px-5 py-2.5 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            View All Courses
          </Link>
        </div>

        {previewCourses.length === 0 ? (
          <p className="text-gray-600 text-lg">
            No courses available right now.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {previewCourses.map((course) => (
              <div
                key={course.id}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition hover:scale-105 duration-300"
              >
                <Link href={`/innovators/courses/${course.id}`}>
                  <div className="relative h-44 cursor-pointer bg-gray-100">
                    <Image
                      src={course.images?.[0] || "/vedu.png"}
                      alt={course.courseName}
                      fill
                      className="object-cover"
                    />
                  </div>

                  <div className="p-5">
                    <h3 className="text-xl font-bold text-black line-clamp-2">
                      {course.courseName}
                    </h3>
                    <p className="text-sm text-gray-600 mt-2 line-clamp-2">
                      {course.features?.[0] ||
                        "Industry-focused practical training"}
                    </p>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default CoursesSection;
