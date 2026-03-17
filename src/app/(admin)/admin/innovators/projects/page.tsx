"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import Cookies from "js-cookie";
import { DOMAIN } from "@/src/env";
import Editor from "@/src/components/Editor";

interface StudentProject {
  id: number;
  projectName: string;
  madeBy: string;
  projectUrl: string;
  description: string;
  techStack: string[];
  images: string[];
}

const API_URL = `${DOMAIN}/api/admin/student-projects`;

export default function AdminStudentProjects() {
  const [projects, setProjects] = useState<StudentProject[]>([]);
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState<StudentProject | null>(null);
  const [form, setForm] = useState({
    projectName: "",
    madeBy: "",
    projectUrl: "",
    description: "",
    techStack: [""],
    images: [] as File[],
  });

  const fetchProjects = async () => {
    setLoading(true);
    try {
      const token = Cookies.get("adminToken");
      const res = await axios.get(API_URL, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setProjects(res.data.data);
    } catch (err) {
      console.error(err);
      alert("Failed to load projects");
    }
    setLoading(false);
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchProjects();
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    idx?: number,
  ) => {
    const { name, value } = e.target;
    if (name === "techStack" && typeof idx === "number") {
      const newStack = [...form.techStack];
      newStack[idx] = value;
      setForm({ ...form, techStack: newStack });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files)
      setForm({ ...form, images: Array.from(e.target.files) });
  };

  const addTech = () =>
    setForm({ ...form, techStack: [...form.techStack, ""] });
  const removeTech = (idx: number) =>
    setForm({ ...form, techStack: form.techStack.filter((_, i) => i !== idx) });

  const handleSubmit = async () => {
    if (!form.projectName.trim()) return alert("Enter project name");
    if (!form.madeBy.trim()) return alert("Enter creator name");

    const formData = new FormData();
    formData.append(
      "project",
      JSON.stringify({
        projectName: form.projectName,
        madeBy: form.madeBy,
        projectUrl: form.projectUrl,
        description: form.description,
        techStack: form.techStack.filter((t) => t.trim()),
      }),
    );
    form.images.forEach((img) => formData.append("images", img));

    try {
      const token = Cookies.get("adminToken");
      if (selected) {
        await axios.put(`${API_URL}/${selected.id}`, formData, {
          headers: { Authorization: `Bearer ${token}` },
        });
      } else {
        await axios.post(API_URL, formData, {
          headers: { Authorization: `Bearer ${token}` },
        });
      }

      alert("Success!");
      setForm({
        projectName: "",
        madeBy: "",
        projectUrl: "",
        description: "",
        techStack: [""],
        images: [],
      });
      setSelected(null);
      fetchProjects();
    } catch (err) {
      console.error(err);
      alert("Failed to save project");
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this project?")) return;
    try {
      await axios.delete(`${API_URL}/${id}`, {
        headers: { Authorization: `Bearer ${Cookies.get("adminToken")}` },
      });
      fetchProjects();
    } catch (err) {
      console.error(err);
      alert("Failed to delete project");
    }
  };

  const handleEdit = (p: StudentProject) => {
    setSelected(p);
    setForm({
      projectName: p.projectName,
      madeBy: p.madeBy,
      projectUrl: p.projectUrl,
      description: p.description ?? "",
      techStack: p.techStack?.length ? p.techStack : [""],
      images: [],
    });
  };

  return (
    <div className="min-h-screen bg-white text-black p-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-10">
          Student Projects Management
        </h1>

        {/* FORM */}
        <div className="border-2 border-gray-300 p-8 rounded-xl bg-white shadow-sm mb-10">
          <h2 className="text-2xl font-bold mb-6">
            {selected ? "Edit Project" : "Add New Project"}
          </h2>

          <div className="grid md:grid-cols-1 gap-4">
            <input
              type="text"
              name="projectName"
              value={form.projectName}
              placeholder="Project Name"
              onChange={handleChange}
              className="border-2 border-gray-300 p-4 text-lg rounded focus:outline-none focus:border-blue-500"
            />

            <input
              type="text"
              name="madeBy"
              value={form.madeBy}
              placeholder="Made By"
              onChange={handleChange}
              className="border-2 border-gray-300 p-4 text-lg rounded focus:outline-none focus:border-blue-500"
            />

            <input
              type="text"
              name="projectUrl"
              value={form.projectUrl}
              placeholder="Project URL"
              onChange={handleChange}
              className="border-2 border-gray-300 p-4 text-lg rounded focus:outline-none focus:border-blue-500"
            />

            <div className="mt-4">
              <label className="font-semibold text-lg block mb-2">
                Description:
              </label>
              <Editor
                value={form.description}
                onChange={(value) =>
                  setForm((prev) => ({ ...prev, description: value }))
                }
              />
            </div>

            {/* TECH STACK */}
            <div className="mt-4">
              <label className="font-semibold text-lg block mb-2">
                Tech Stack:
              </label>
              {form.techStack.map((t, i) => (
                <div key={i} className="flex gap-3 mb-2">
                  <input
                    type="text"
                    name="techStack"
                    value={t}
                    placeholder={`Tech ${i + 1}`}
                    onChange={(e) => handleChange(e, i)}
                    className="border-2 border-gray-300 p-3 flex-1 rounded focus:outline-none focus:border-blue-500"
                  />
                  {form.techStack.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeTech(i)}
                      className="bg-red-500 hover:bg-red-600 text-white px-4 rounded"
                    >
                      Remove
                    </button>
                  )}
                </div>
              ))}
              <button
                type="button"
                onClick={addTech}
                className="text-blue-600 font-semibold mt-2"
              >
                + Add Tech
              </button>
            </div>

            {/* IMAGES */}
            <div className="mt-4">
              <label className="font-semibold text-lg block mb-2">
                Images:
              </label>
              <input
                type="file"
                multiple
                onChange={handleFileChange}
                className="border-2 border-gray-300 p-3 w-full rounded"
              />
              {form.images.length > 0 && (
                <p className="text-sm text-gray-600 mt-2">
                  {form.images.length} file(s) selected
                </p>
              )}
            </div>
          </div>

          <div className="flex gap-4 mt-6">
            <button
              onClick={handleSubmit}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded font-semibold"
            >
              {selected ? "Update Project" : "Create Project"}
            </button>
            {selected && (
              <button
                onClick={() => {
                  setSelected(null);
                  setForm({
                    projectName: "",
                    madeBy: "",
                    projectUrl: "",
                    description: "",
                    techStack: [""],
                    images: [],
                  });
                }}
                className="bg-gray-400 hover:bg-gray-500 text-white px-6 py-3 rounded font-semibold"
              >
                Cancel
              </button>
            )}
          </div>
        </div>

        {/* PROJECTS LIST */}
        <div>
          <h2 className="text-2xl font-bold mb-6">
            Available Projects ({projects.length})
          </h2>

          {loading ? (
            <p className="text-gray-600">Loading projects...</p>
          ) : projects.length === 0 ? (
            <div className="text-center py-10 bg-gray-100 rounded-lg">
              No projects yet. Create one to get started!
            </div>
          ) : (
            <div className="space-y-5">
              {projects.map((p) => (
                <div
                  key={p.id}
                  className="border-2 border-gray-300 p-6 rounded-xl shadow-sm hover:shadow-md transition"
                >
                  <h3 className="font-bold text-xl mb-1">{p.projectName}</h3>
                  <p className="text-gray-700 mb-1">
                    <span className="font-semibold">Made By:</span> {p.madeBy}
                  </p>
                  {p.projectUrl && (
                    <p className="text-blue-600 mb-2">
                      <a href={p.projectUrl} target="_blank" rel="noreferrer">
                        Project Link
                      </a>
                    </p>
                  )}
                  <p className="mb-2">{p.description}</p>

                  {p.techStack.length > 0 && (
                    <p className="text-sm text-gray-700 mb-2">
                      <span className="font-semibold">Tech Stack:</span>{" "}
                      {p.techStack.join(", ")}
                    </p>
                  )}

                  <div className="flex gap-3 mt-3">
                    <button
                      onClick={() => handleEdit(p)}
                      className="bg-yellow-500 hover:bg-yellow-600 px-4 py-2 rounded font-semibold"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(p.id)}
                      className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded font-semibold"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
