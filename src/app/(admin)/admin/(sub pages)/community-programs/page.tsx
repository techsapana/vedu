"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import Cookies from "js-cookie";
import { DOMAIN } from "@/src/env";
import Editor from "@/src/components/Editor";

interface CommunityProgram {
  id: number;
  programName: string;
  description: string;
  content: string;
  features: string[];
  images: string[];
}

const API_URL = `${DOMAIN}/api/admin/community-programs`;

export default function AdminCommunityPrograms() {
  const [programs, setPrograms] = useState<CommunityProgram[]>([]);
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState<CommunityProgram | null>(null);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    programName: "",
    description: "",
    content: "",
    features: [""],
    images: [] as File[],
  });

  const fetchPrograms = async () => {
    setLoading(true);
    setError("");
    try {
      const token = Cookies.get("adminToken");
      const res = await axios.get(API_URL, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setPrograms(res.data.data);
    } catch (err) {
      console.error(err);
      setError("Failed to load community programs");
    }
    setLoading(false);
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchPrograms();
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
    if (e.target.files) {
      setForm({ ...form, images: Array.from(e.target.files) });
    }
  };

  const addFeature = () =>
    setForm({ ...form, features: [...form.features, ""] });
  const removeFeature = (idx: number) => {
    const newFeatures = form.features.filter((_, i) => i !== idx);
    setForm({ ...form, features: newFeatures });
  };

  const handleSubmit = async () => {
    if (!form.programName.trim()) {
      alert("Please enter a program name");
      return;
    }
    if (!form.description.trim()) {
      alert("Please enter a description");
      return;
    }
    if (form.features.some((f) => !f.trim())) {
      alert("Please fill in all features or remove empty ones");
      return;
    }

    const formData = new FormData();
    formData.append(
      "community",
      JSON.stringify({
        programName: form.programName,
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
        programName: "",
        description: "",
        content: "",
        features: [""],
        images: [],
      });
      setSelected(null);
      fetchPrograms();
    } catch (err) {
      console.error(err);
      alert("Failed to save program");
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this program?")) return;
    try {
      await axios.delete(`${API_URL}/${id}`, {
        headers: { Authorization: `Bearer ${Cookies.get("adminToken")}` },
      });
      fetchPrograms();
    } catch (err) {
      console.error(err);
      alert("Failed to delete program");
    }
  };

  const handleEdit = (p: CommunityProgram) => {
    setSelected(p);
    setForm({
      programName: p.programName,
      description: p.description,
      content: p.content || "",
      features: p.features,
      images: [],
    });
  };

  return (
    <div className="min-h-screen bg-white text-black p-6">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl font-bold mb-10 text-black">
          Community Program Management
        </h1>

        {error && (
          <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-md">
            {error}
          </div>
        )}

        {/* FORM */}
        <div className="border-2 border-gray-300 p-8 rounded-xl bg-white shadow-sm mb-10">
          <h2 className="text-2xl font-bold mb-6">
            {selected ? "Edit Program" : "Add New Program"}
          </h2>

          <input
            type="text"
            name="programName"
            value={form.programName}
            placeholder="Program Name"
            onChange={handleChange}
            className="border-2 border-gray-300 p-4 text-lg w-full mb-4 rounded focus:outline-none focus:border-blue-500"
          />

          <div className="mb-6">
            <label className="font-semibold block mb-3 text-lg">
              Description:
            </label>
            <Editor
              value={form.description}
              onChange={(value) => setForm({ ...form, description: value })}
            />
          </div>

          <div className="mb-6">
            <label className="font-semibold block mb-3 text-lg">Content:</label>
            <Editor
              value={form.content}
              onChange={(value) => setForm({ ...form, content: value })}
            />
          </div>

          {/* FEATURES */}
          <div className="mb-6">
            <label className="font-semibold block mb-3 text-lg">
              Features:
            </label>

            <div className="space-y-3">
              {form.features.map((f, i) => (
                <div key={i} className="flex gap-3">
                  <input
                    type="text"
                    name="features"
                    value={f}
                    onChange={(e) => handleChange(e, i)}
                    placeholder={`Feature ${i + 1}`}
                    className="border-2 border-gray-300 p-3 text-lg flex-1 rounded focus:outline-none focus:border-blue-500"
                  />

                  {form.features.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeFeature(i)}
                      className="bg-red-500 hover:bg-red-600 text-white px-4 rounded font-semibold"
                    >
                      Remove
                    </button>
                  )}
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={addFeature}
              className="text-blue-600 font-semibold mt-3 text-lg"
            >
              + Add Feature
            </button>
          </div>

          {/* IMAGES */}
          <div className="mb-6">
            <label className="font-semibold block mb-2 text-lg">Images:</label>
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

          <div className="flex gap-4">
            <button
              onClick={handleSubmit}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded font-semibold text-lg"
            >
              {selected ? "Update Program" : "Create Program"}
            </button>

            {selected && (
              <button
                onClick={() => {
                  setSelected(null);
                  setForm({
                    programName: "",
                    description: "",
                    content: "",
                    features: [""],
                    images: [],
                  });
                }}
                className="bg-gray-400 hover:bg-gray-500 text-white px-6 py-3 rounded font-semibold text-lg"
              >
                Cancel
              </button>
            )}
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-bold mb-6">
            Available Programs ({programs?.length})
          </h2>

          {loading ? (
            <p className="text-gray-600">Loading programs...</p>
          ) : programs?.length === 0 ? (
            <div className="text-center py-10 bg-gray-100 rounded-lg">
              No programs yet. Create one to get started!
            </div>
          ) : (
            <div className="space-y-5">
              {programs.map((p) => (
                <div
                  key={p.id}
                  className="border-2 border-gray-300 p-6 rounded-xl shadow-sm hover:shadow-md transition"
                >
                  <h3 className="font-bold text-xl mb-2">{p.programName}</h3>
                  <p className="mb-3">{p.description}</p>

                  {p.features.length > 0 && (
                    <p className="text-sm text-gray-700 mb-3">
                      <span className="font-semibold">Features:</span>{" "}
                      {p.features.join(", ")}
                    </p>
                  )}

                  <div className="flex gap-3">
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
