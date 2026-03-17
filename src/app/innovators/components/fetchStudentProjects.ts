import { DOMAIN } from "@/src/env";

export interface StudentProject {
  id: number;
  projectName: string;
  madeBy: string;
  projectUrl?: string;
  projectURL?: string;
  url?: string;
  demoUrl?: string;
  githubUrl?: string;
  projectDescription?: string;
  description?: string;
  content?: string;
  techStack: string[];
  images: string[];
}

const extractFirstUrl = (...candidates: Array<string | undefined>) => {
  const urlPattern = /(https?:\/\/[^\s)\]\"']+)/i;

  for (const value of candidates) {
    if (!value) continue;
    const match = value.match(urlPattern);

    if (match?.[1]) {
      return match[1];
    }
  }

  return undefined;
};

export const resolveProjectUrl = (project: StudentProject) => {
  return (
    project.projectUrl ||
    project.projectURL ||
    project.url ||
    project.demoUrl ||
    project.githubUrl ||
    extractFirstUrl(
      project.projectDescription,
      project.description,
      project.content,
    )
  );
};

interface StudentProjectsResponse {
  success: boolean;
  data: StudentProject[];
}

export const fetchStudentProjects = async (): Promise<StudentProject[]> => {
  if (!DOMAIN) {
    return [];
  }

  try {
    const response = await fetch(`${DOMAIN}/api/public/student-projects`, {
      next: { revalidate: 300 },
    });

    if (!response.ok) {
      return [];
    }

    const json = (await response.json()) as StudentProjectsResponse;

    if (!json.success || !Array.isArray(json.data)) {
      return [];
    }

    return json.data;
  } catch {
    return [];
  }
};

export const fetchStudentProjectById = async (
  id: number,
): Promise<StudentProject | null> => {
  if (!DOMAIN) {
    return null;
  }

  try {
    const response = await fetch(
      `${DOMAIN}/api/public/student-projects/${id}`,
      {
        next: { revalidate: 300 },
      },
    );

    if (response.ok) {
      const json = (await response.json()) as {
        success?: boolean;
        data?: StudentProject;
      };

      if (json.success && json.data && typeof json.data.id === "number") {
        return json.data;
      }
    }
  } catch {
    // fall back to list fetch below
  }

  const projects = await fetchStudentProjects();
  return projects.find((project) => project.id === id) ?? null;
};
