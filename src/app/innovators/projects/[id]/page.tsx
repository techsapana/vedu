import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  fetchStudentProjectById,
  resolveProjectUrl,
} from "../../components/fetchStudentProjects";
import EditorViewer from "@/src/components/EditorViewer";

interface ProjectDetailsPageProps {
  params: Promise<{ id: string }>;
}

const ProjectDetailsPage = async ({ params }: ProjectDetailsPageProps) => {
  const { id } = await params;
  const projectId = Number(id);

  if (!Number.isFinite(projectId)) {
    notFound();
  }

  const project = await fetchStudentProjectById(projectId);

  if (!project) {
    notFound();
  }

  const projectUrl = resolveProjectUrl(project);

  return (
    <div className="min-h-screen bg-gray-50 pt-28 pb-16 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between gap-4 mb-8 flex-wrap">
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-black">
            {project.projectName}
          </h1>
          <Link
            href="/innovators/projects"
            className="inline-flex items-center bg-white border border-gray-300 text-gray-700 px-5 py-2.5 rounded-lg font-semibold hover:bg-gray-100 transition"
          >
            Back to Projects
          </Link>
        </div>

        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="relative w-full h-72 bg-gray-100">
            <Image
              src={project.images?.[0] || "/vedu.png"}
              alt={project.projectName}
              fill
              className="object-cover"
            />
          </div>

          <div className="p-6 md:p-8 space-y-10">
            <div>
              <p className="text-gray-600 text-lg">
                <span className="font-semibold text-black">Made by:</span>{" "}
                {project.madeBy}
              </p>
            </div>

            {/* Tech Stack Section */}
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-black mb-2 pb-2 border-b-2 border-gray-200">
                Tech Stack
              </h2>

              {project.techStack?.length ? (
                <div className="flex flex-wrap gap-2 mt-4">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="bg-blue-50 text-blue-800 text-sm font-semibold px-3 py-1 rounded-full border border-blue-100"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-gray-600 mt-4">No tech stack listed.</p>
              )}
            </div>

            {/* Project URL Button */}
            {projectUrl && (
              <div>
                <Link
                  href={projectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center bg-blue-600 text-white px-5 py-2.5 rounded-lg font-semibold hover:bg-blue-700 transition"
                >
                  Open Project URL
                </Link>
              </div>
            )}

            {/* Project Description Section */}
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-black mb-2 pb-2 border-b-2 border-gray-200">
                Project Description
              </h2>

              <div className="mt-6">
                <EditorViewer content={project.description || ""} className="-ml-14" />
              </div>
            </div>

            {/* More Images Section */}
            {project.images?.length > 1 && (
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-black mb-2 pb-2 border-b-2 border-gray-200">
                  More Images
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
                  {project.images.slice(1).map((image, index) => (
                    <div
                      key={`${project.id}-${index + 1}`}
                      className="relative h-52 bg-gray-100 rounded-lg overflow-hidden"
                    >
                      <Image
                        src={image || "/vedu.png"}
                        alt={`${project.projectName} image ${index + 2}`}
                        fill
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetailsPage;
