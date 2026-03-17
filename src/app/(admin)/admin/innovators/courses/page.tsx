"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import Cookies from "js-cookie";
import { DOMAIN } from "@/src/env";
import Editor from "@/src/components/Editor";

interface VeduCourse {
  id: number;
  courseName: string;
  description: string;
  content: string;
  features: string[];
  images: string[];
}

const API_URL = `${DOMAIN}/api/admin/vedu-courses`;

export default function AdminVeduCourses() {
  const [courses, setCourses] = useState<VeduCourse[]>([]);
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState<VeduCourse | null>(null);
  const [form, setForm] = useState({
    courseName: "",
    description: "",
    content: "",
    features: [""],
    images: [] as File[],
  });

  const fetchCourses = async () => {
    setLoading(true);
    try {
      const token = Cookies.get("adminToken");
      const res = await axios.get(API_URL, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setCourses(res.data.data);
    } catch (err) {
      console.error(err);
      alert("Failed to load courses");
    }
    setLoading(false);
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchCourses();
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    idx?: number,
  ) => {
    const { name, value } = e.target;
    if (name === "features" && typeof idx === "number") {
      const newFeatures = [...form.features];
      newFeatures[idx] = value;
      setForm({ ...form, features: newFeatures });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files)
      setForm({ ...form, images: Array.from(e.target.files) });
  };

  const addFeature = () =>
    setForm({ ...form, features: [...form.features, ""] });
  const removeFeature = (idx: number) =>
    setForm({ ...form, features: form.features.filter((_, i) => i !== idx) });

  const handleSubmit = async () => {
    if (!form.courseName.trim()) return alert("Enter course name");
    if (!form.description.trim()) return alert("Enter description");

    const formData = new FormData();
    formData.append(
      "vedu",
      JSON.stringify({
        courseName: form.courseName,
        description: form.description,
        content: form.content,
        features: form.features.filter((f) => f.trim()),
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
        courseName: "",
        description: "",
        content: "",
        features: [""],
        images: [],
      });
      setSelected(null);
      fetchCourses();
    } catch (err) {
      console.error(err);
      alert("Failed to save course");
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this course?")) return;
    try {
      await axios.delete(`${API_URL}/${id}`, {
        headers: { Authorization: `Bearer ${Cookies.get("adminToken")}` },
      });
      fetchCourses();
    } catch (err) {
      console.error(err);
      alert("Failed to delete course");
    }
  };

  const handleEdit = (c: VeduCourse) => {
    setSelected(c);
    setForm({
      courseName: c.courseName,
      description: c.description,
      content: c.content,
      features: c.features,
      images: [],
    });
  };

  return (
    <div className="min-h-screen bg-white text-black p-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-10">Vedu Courses Management</h1>

        {/* FORM */}
        <div className="border-2 border-gray-300 p-8 rounded-xl bg-white shadow-sm mb-10">
          <h2 className="text-2xl font-bold mb-6">
            {selected ? "Edit Course" : "Add New Course"}
          </h2>

          <div className="grid md:grid-cols-1 gap-4">
            <input
              type="text"
              name="courseName"
              value={form.courseName}
              placeholder="Course Name"
              onChange={handleChange}
              className="border-2 border-gray-300 p-4 text-lg rounded focus:outline-none focus:border-blue-500"
            />

            <div className="mt-4">
              <label className="font-semibold text-lg block mb-2">
                Description:
              </label>
              <Editor
                value={form.description}
                onChange={(value) => setForm({ ...form, description: value })}
              />
            </div>

            <div className="mt-4">
              <label className="font-semibold text-lg block mb-2">
                Full Content:
              </label>
              <Editor
                value={form.content}
                onChange={(value) => setForm({ ...form, content: value })}
              />
            </div>

            {/* FEATURES */}
            <div className="mt-4">
              <label className="font-semibold text-lg block mb-2">
                Features:
              </label>
              {form.features.map((f, i) => (
                <div key={i} className="flex gap-3 mb-2">
                  <input
                    type="text"
                    name="features"
                    value={f}
                    placeholder={`Feature ${i + 1}`}
                    onChange={(e) => handleChange(e, i)}
                    className="border-2 border-gray-300 p-3 flex-1 rounded focus:outline-none focus:border-blue-500"
                  />
                  {form.features.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeFeature(i)}
                      className="bg-red-500 hover:bg-red-600 text-white px-4 rounded"
                    >
                      Remove
                    </button>
                  )}
                </div>
              ))}
              <button
                type="button"
                onClick={addFeature}
                className="text-blue-600 font-semibold mt-2"
              >
                + Add Feature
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
              {selected ? "Update Course" : "Create Course"}
            </button>
            {selected && (
              <button
                onClick={() => {
                  setSelected(null);
                  setForm({
                    courseName: "",
                    description: "",
                    content: "",
                    features: [""],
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

        {/* COURSES LIST */}
        <div>
          <h2 className="text-2xl font-bold mb-6">
            Available Vedu Courses ({courses.length})
          </h2>

          {loading ? (
            <p className="text-gray-600">Loading courses...</p>
          ) : courses.length === 0 ? (
            <div className="text-center py-10 bg-gray-100 rounded-lg">
              No courses yet. Create one to get started!
            </div>
          ) : (
            <div className="space-y-5">
              {courses.map((c) => (
                <div
                  key={c.id}
                  className="border-2 border-gray-300 p-6 rounded-xl shadow-sm hover:shadow-md transition"
                >
                  <h3 className="font-bold text-xl mb-1">{c.courseName}</h3>
                  <p className="mb-3">{c.description}</p>

                  {c.features.length > 0 && (
                    <p className="text-sm text-gray-700 mb-2">
                      <span className="font-semibold">Features:</span>{" "}
                      {c.features.join(", ")}
                    </p>
                  )}

                  <div className="flex gap-3 mt-3">
                    <button
                      onClick={() => handleEdit(c)}
                      className="bg-yellow-500 hover:bg-yellow-600 px-4 py-2 rounded font-semibold"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(c.id)}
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
