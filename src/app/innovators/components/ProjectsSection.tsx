import Image from "next/image";
import Link from "next/link";
import { fetchStudentProjects } from "./fetchStudentProjects";

export interface StudentProject {
  id: number;
  projectName: string;
  madeBy: string;
  projectUrl?: string;
  techStack: string[];
  images: string[];
}

const ProjectsSection = async () => {
  const projects: StudentProject[] = await fetchStudentProjects();
  const previewProjects = projects.slice(0, 4);

  return (
    <section id="projects" className="py-20 px-6 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between gap-4 mb-12 flex-wrap">
          <h2 className="text-4xl font-bold">Our Student Projects</h2>
          <Link
            href="/innovators/projects"
            className="inline-flex items-center bg-blue-600 text-white px-5 py-2.5 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            View All Projects
          </Link>
        </div>

        {previewProjects.length === 0 ? (
          <p className="text-gray-600 text-lg">
            No student projects available right now.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {previewProjects.map((project: StudentProject) => {
              return (
                <div
                  key={project.id}
                  className="bg-white rounded-2xl cursor-pointer shadow-md overflow-hidden transition-transform duration-300 hover:scale-105"
                >
                  <Link href={`/innovators/projects/${project.id}`}>
                    <div className="relative h-48 w-full bg-gray-100">
                      <Image
                        src={project.images?.[0] || "/vedu.png"}
                        alt={project.projectName}
                        fill
                        className="object-cover"
                      />
                    </div>

                    <div className="p-5 flex flex-col justify-between h-full">
                      <div>
                        <h3 className="text-xl font-bold text-black line-clamp-2">
                          {project.projectName}
                        </h3>
                        <p className="text-sm text-gray-600 mt-2 line-clamp-1">
                          By {project.madeBy}
                        </p>

                        {project.techStack && project.techStack.length > 0 && (
                          <div className="mt-3 flex flex-wrap gap-2">
                            {project.techStack.map((tech) => (
                              <span
                                key={tech}
                                className="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-1 rounded-full"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </Link>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default ProjectsSection;
