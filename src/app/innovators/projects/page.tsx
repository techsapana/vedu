import Image from "next/image";
import Link from "next/link";
import { fetchStudentProjects } from "../components/fetchStudentProjects";

const InnovatorsProjectsPage = async () => {
  const projects = await fetchStudentProjects();

  return (
    <div className="min-h-screen bg-gray-50 pt-28 pb-16 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between gap-4 mb-10 flex-wrap">
          <h1 className="text-4xl font-bold text-black">
            All Student Projects
          </h1>
          <Link
            href="/innovators"
            className="inline-flex items-center bg-white border border-gray-300 text-gray-700 px-5 py-2.5 rounded-lg font-semibold hover:bg-gray-100 transition"
          >
            Back to Innovators
          </Link>
        </div>

        {projects.length === 0 ? (
          <p className="text-gray-600 text-lg">
            No student projects available right now.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => {
              const descriptionLink = `/innovators/projects/${project.id}`;
              const summary =
                project.projectDescription ||
                project.description ||
                project.content ||
                "Explore full project details and implementation approach.";

              return (
                <div
                  key={project.id}
                  className="bg-white rounded-2xl border border-gray-100 shadow-md overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                >
                  <Link href={descriptionLink} className="block group">
                    <div className="relative h-52 bg-gray-100 overflow-hidden">
                      <Image
                        src={project.images?.[0] || "/vedu.png"}
                        alt={project.projectName}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>

                    <div className="p-6 pb-4">
                      <h2 className="text-2xl font-bold text-black line-clamp-2 group-hover:text-blue-700 transition-colors">
                        {project.projectName}
                      </h2>
                      <p className="text-gray-600 mt-2">By {project.madeBy}</p>
                      <p className="text-gray-600 mt-3 line-clamp-3">
                        {summary}
                      </p>
                    </div>
                  </Link>

                  <div className="px-6 pb-4">
                    {project.techStack?.length ? (
                      <div className="flex flex-wrap gap-2">
                        {project.techStack.slice(0, 5).map((tech) => (
                          <span
                            key={`${project.id}-${tech}`}
                            className="inline-flex items-center rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold px-3 py-1"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    ) : null}
                  </div>

                  {/* {projectUrl ? (
                      <Link
                        href={projectUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center bg-blue-600 text-white py-2.5 rounded-xl font-semibold hover:bg-blue-700 shadow-sm hover:shadow-md transition-all"
                      >
                        View Project URL
                      </Link>
                    ) : (
                      <Link
                        href={descriptionLink}
                        className="inline-flex items-center justify-center bg-gray-100 text-gray-700 py-2.5 rounded-xl font-semibold hover:bg-gray-200 transition"
                      >
                        Find URL in Description
                      </Link>
                    )} */}

                  {/* <Link
                      href={descriptionLink}
                      className="inline-flex items-center justify-center bg-white border border-gray-300 text-gray-800 py-2.5 rounded-xl font-semibold hover:bg-gray-50 transition"
                    >
                      View Project Description
                    </Link> */}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default InnovatorsProjectsPage;
