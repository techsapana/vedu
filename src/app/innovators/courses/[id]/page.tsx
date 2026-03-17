import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { fetchVeduCourseById } from "../../components/fetchVeduCourses";
import EditorViewer from "@/src/components/EditorViewer";
import InnovatorsEnrollmentForm from "../../components/InnovatorsEnrollmentForm";
import {
  FaCheck,
  FaChartLine,
  FaLightbulb,
  FaUserGraduate,
  FaCalendar,
  FaCertificate,
  FaBook,
  FaAward,
} from "react-icons/fa";
import { MdOutlineDescription, MdReviews } from "react-icons/md";

interface CourseDetailsPageProps {
  params: Promise<{ id: string }>;
}

const CourseDetailsPage = async ({ params }: CourseDetailsPageProps) => {
  const { id } = await params;
  const courseId = Number(id);

  if (!Number.isFinite(courseId)) {
    notFound();
  }

  const course = await fetchVeduCourseById(courseId);

  if (!course) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-50 text-gray-700">
      <section
        className="relative text-white pt-28 pb-16 md:pt-36 md:pb-24 px-4 sm:px-6 lg:px-8 bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(rgba(30, 58, 138, 0.88), rgba(30, 58, 138, 0.88)), url(${course.images?.[0] || "/vedu.png"})`,
        }}
      >
        <div className="max-w-7xl mx-auto grid lg:grid-cols-3 gap-12 items-start">
          <div className="lg:col-span-2 space-y-6">
            <nav className="flex items-center gap-2 text-sm text-gray-200">
              <Link href="/innovators" className="hover:text-white transition">
                Innovators
              </Link>
              <span>•</span>
              <Link
                href="/innovators/courses"
                className="hover:text-white transition"
              >
                Courses
              </Link>
              <span>•</span>
              <span className="font-medium">{course.courseName}</span>
            </nav>

            <span className="inline-block bg-white/15 text-white text-sm font-semibold px-4 py-2 rounded border border-white/30">
              Innovators Course
            </span>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight drop-shadow-[0_6px_20px_rgba(0,0,0,0.45)]">
              {course.courseName}
            </h1>

            <div className="space-y-4 pt-4 rounded-2xl border border-white/20 bg-white/10 backdrop-blur-md p-4 md:p-6 shadow-[0_12px_32px_rgba(0,0,0,0.25)]">
              <p className="inline-block text-base md:text-xl font-semibold text-blue-100">
                Course Description
              </p>

              {course.description ? (
                <EditorViewer
                  content={course.description}
                  className="text-base -ml-14 md:text-lg leading-relaxed max-w-full [&_.bn-editor]:text-white! [&_.bn-inline-content]:text-white! [&_.bn-block-content]:text-white! [&_.bn-block-content_*]:text-white!"
                />
              ) : (
                <p className="text-white text-base md:text-lg leading-relaxed">
                  Learn {course.courseName} from beginner to advanced with
                  practical guidance.
                </p>
              )}
            </div>

            <div className="flex flex-wrap gap-4 pt-6">
              <Link
                href="/innovators/courses"
                className="inline-flex items-center bg-white text-blue-900 font-semibold px-8 py-3 rounded-lg hover:bg-gray-100 transition"
              >
                Back to Courses
              </Link>
            </div>
          </div>

          <div className="bg-white text-gray-700 rounded-xl shadow-2xl p-8">
            <h2 className="text-2xl font-bold mb-6 border-b-4 border-blue-900 pb-3 inline-block">
              Enroll Now
            </h2>

            <InnovatorsEnrollmentForm
              courseId={course.id}
              courseName={course.courseName}
            />

            <h3 className="text-lg font-semibold mt-8 mb-4 text-gray-900">
              Course Highlights
            </h3>

            <div className="space-y-4">
              <div className="bg-gray-50 border border-gray-200 p-4 rounded-lg">
                <p className="text-sm font-medium text-gray-500">Course ID</p>
                <p className="text-lg font-semibold text-gray-900 mt-1">
                  #{course.id}
                </p>
              </div>

              <div className="bg-gray-50 border border-gray-200 p-4 rounded-lg">
                <p className="text-sm font-medium text-gray-500">Topics</p>
                <p className="text-lg font-semibold text-gray-900 mt-1">
                  {course.features?.length || 0}
                </p>
              </div>

              <div className="bg-gray-50 border border-gray-200 p-4 rounded-lg">
                <p className="text-sm font-medium text-gray-500">Format</p>
                <p className="text-lg font-semibold text-gray-900 mt-1">
                  Project-Based Learning
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: FaChartLine, value: "1200+", label: "Students Enrolled" },
            { icon: FaLightbulb, value: "50+", label: "Practical Projects" },
            { icon: FaUserGraduate, value: "95%", label: "Satisfaction Rate" },
          ].map((stat, idx) => (
            <div
              key={idx}
              className="bg-white border-2 border-gray-200 rounded-xl p-8 text-center hover:shadow-lg transition"
            >
              <div className="w-16 h-16 bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <stat.icon className="text-white text-2xl" />
              </div>
              <h3 className="text-4xl font-bold text-blue-900 mb-2">
                {stat.value}
              </h3>
              <p className="font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">
              Master {course.courseName} with Innovators
            </h2>

            <div className="bg-white p-6 rounded-lg shadow-sm max-h-144 overflow-y-auto space-y-8">
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-blue-900 flex items-center gap-2">
                  <MdOutlineDescription className="text-3xl" />
                  Description
                </h3>
                {course.description ? (
                  <EditorViewer
                    content={course.description}
                    className="text-gray-700 -ml-14 leading-relaxed max-w-full"
                  />
                ) : (
                  <p className="text-gray-700">
                    This course covers fundamentals to advanced skills with
                    guided practice.
                  </p>
                )}
              </div>

              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-blue-900 flex items-center gap-2">
                  <FaBook className="text-2xl" /> Curriculum
                </h3>
                {course.features && course.features.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {course.features.map((feature, idx) => (
                      <div
                        key={`${feature}-${idx}`}
                        className="flex items-start gap-3 bg-gray-50 p-3 rounded-lg"
                      >
                        <FaCheck className="text-green-500 mt-1" />
                        <p className="text-gray-700">{feature}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-600">
                    Curriculum details will be available soon.
                  </p>
                )}
              </div>

              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-blue-900 flex items-center gap-2">
                  <FaBook className="text-2xl" /> Content
                </h3>
                {course.content ? (
                  <EditorViewer
                    content={course.content}
                    className="text-gray-700 -ml-14 leading-relaxed max-w-full"
                  />
                ) : (
                  <p className="text-gray-600">Detailed content coming soon.</p>
                )}
              </div>

              <div className="space-y-3">
                <h3 className="text-2xl flex items-center gap-2 font-bold text-blue-900">
                  <MdReviews className="text-3xl" /> Reviews
                </h3>
                <p className="text-gray-600">
                  Student reviews will be displayed here.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            {[
              { icon: FaCalendar, title: "Duration", value: "3-4 Months" },
              {
                icon: FaCertificate,
                title: "Certification",
                value: "Industry-Recognized Certificate",
              },
              { icon: FaBook, title: "Mode", value: "Online & Offline" },
              { icon: FaAward, title: "Level", value: "Beginner to Advanced" },
            ].map((info, idx) => (
              <div
                key={idx}
                className="bg-white p-6 rounded-xl border border-gray-200 flex items-start gap-4"
              >
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <info.icon className="text-blue-700 text-xl" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">{info.title}</h4>
                  <p className="text-gray-600 text-sm">{info.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {course.images?.length > 1 && (
        <section className="pb-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-6">
              More Images
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {course.images.slice(1).map((image, index) => (
                <div
                  key={`${course.id}-${index + 1}`}
                  className="relative h-52 bg-gray-100 rounded-lg overflow-hidden"
                >
                  <Image
                    src={image || "/vedu.png"}
                    alt={`${course.courseName} image ${index + 2}`}
                    fill
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default CourseDetailsPage;
