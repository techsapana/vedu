import { DOMAIN } from "@/src/env";

export interface VeduCourse {
  id: number;
  courseName: string;
  description: string;
  content: string;
  features: string[];
  images: string[];
}

interface VeduCoursesResponse {
  success: boolean;
  data: VeduCourse[];
}

interface VeduCourseResponse {
  success: boolean;
  message?: string;
  data?: VeduCourse;
}

export const fetchVeduCourses = async (): Promise<VeduCourse[]> => {
  if (!DOMAIN) {
    return [];
  }

  try {
    const response = await fetch(`${DOMAIN}/api/public/vedu-courses`, {
      next: { revalidate: 300 },
    });

    if (!response.ok) {
      return [];
    }

    const json = (await response.json()) as VeduCoursesResponse;

    if (!json.success || !Array.isArray(json.data)) {
      return [];
    }

    return json.data;
  } catch {
    return [];
  }
};

export const fetchVeduCourseById = async (
  id: number,
): Promise<VeduCourse | null> => {
  if (!DOMAIN) {
    return null;
  }

  try {
    const response = await fetch(`${DOMAIN}/api/public/vedu-courses/${id}`, {
      next: { revalidate: 300 },
    });

    if (!response.ok) {
      return null;
    }

    const json = (await response.json()) as VeduCourseResponse;

    if (!json.success || !json.data) {
      return null;
    }

    return json.data;
  } catch {
    return null;
  }
};
