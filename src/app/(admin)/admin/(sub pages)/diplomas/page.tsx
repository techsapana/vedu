"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import Cookies from "js-cookie";
import { DOMAIN } from "@/src/env";
import Editor from "@/src/components/Editor";

interface Diploma {
  id: number;
  diplomaName: string;
  description: string;
  content: string;
  features: string[];
  images: string[];
}

const API_URL = `${DOMAIN}/api/admin/diplomas`;

export default function AdminDiplomas() {
  const [diplomas, setDiplomas] = useState<Diploma[]>([]);
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState<Diploma | null>(null);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    diplomaName: "",
    description: "",
    content: "",
    features: [""],
    images: [] as File[],
  });

  const fetchDiplomas = async () => {
    console.log("fetchDiplomas called with API_URL:", API_URL);
    setLoading(true);
    setError("");
    try {
      const token = Cookies.get("adminToken");
      console.log("Token:", token);
      const res = await axios.get(API_URL, {
        headers: { Authorization: `Bearer ${token}` },
      });
      console.log("Response:", res.data);
      setDiplomas(res.data.data);
    } catch (err) {
      console.error(err);
      setError("Failed to load diplomas");
    }
    setLoading(false);
  };

  useEffect(() => {
    console.log("useEffect running, fetching diplomas...");
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchDiplomas();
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
    if (!form.diplomaName.trim()) {
      alert("Please enter a diploma name");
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
      "diploma",
      JSON.stringify({
        diplomaName: form.diplomaName,
        description: form.description,
        content: form.content,
        features: form.features.filter((f) => f.trim()),
      }),
    );
    form.images.forEach((img) => formData.append("images", img));

    try {
      if (selected) {
        await axios.put(`${API_URL}/${selected.id}`, formData, {
          headers: {
            Authorization: `Bearer ${Cookies.get("adminToken")}`,
          },
        });
      } else {
        await axios.post(API_URL, formData, {
          headers: {
            Authorization: `Bearer ${Cookies.get("adminToken")}`,
          },
        });
      }
      alert("Success!");
      setForm({
        diplomaName: "",
        description: "",
        content: "",
        features: [""],
        images: [],
      });
      setSelected(null);
      fetchDiplomas();
    } catch (err) {
      console.error(err);
      alert("Failed to save diploma");
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this diploma?")) return;
    try {
      await axios.delete(`${API_URL}/${id}`, {
        headers: { Authorization: `Bearer ${Cookies.get("adminToken")}` },
      });
      fetchDiplomas();
    } catch (err) {
      console.error(err);
      alert("Failed to delete diploma");
    }
  };

  const handleEdit = (d: Diploma) => {
    setSelected(d);
    setForm({
      diplomaName: d.diplomaName,
      description: d.description,
      content: d.content || "",
      features: d.features,
      images: [],
    });
  };

  return (
    <div className="min-h-screen bg-white text-black p-6">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl font-bold mb-10 text-black">
          Diploma Management
        </h1>

        {error && (
          <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-md">
            {error}
          </div>
        )}

        {/* FORM (TOP, BIGGER) */}
        <div className="border-2 border-gray-300 p-8 rounded-xl bg-white shadow-sm mb-10">
          <h2 className="text-2xl font-bold mb-6">
            {selected ? "Edit Diploma" : "Add New Diploma"}
          </h2>

          <input
            type="text"
            name="diplomaName"
            value={form.diplomaName}
            placeholder="Diploma Name"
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
              {selected ? "Update Diploma" : "Create Diploma"}
            </button>

            {selected && (
              <button
                onClick={() => {
                  setSelected(null);
                  setForm({
                    diplomaName: "",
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
            Available Diplomas ({diplomas?.length})
          </h2>

          {loading ? (
            <p className="text-gray-600">Loading diplomas...</p>
          ) : diplomas?.length === 0 ? (
            <div className="text-center py-10 bg-gray-100 rounded-lg">
              No diplomas yet. Create one to get started!
            </div>
          ) : (
            <div className="space-y-5">
              {diplomas.map((d) => (
                <div
                  key={d.id}
                  className="border-2 border-gray-300 p-6 rounded-xl shadow-sm hover:shadow-md transition"
                >
                  <h3 className="font-bold text-xl mb-2">{d.diplomaName}</h3>
                  <p className="mb-3">{d.description}</p>

                  {d.features.length > 0 && (
                    <p className="text-sm text-gray-700 mb-3">
                      <span className="font-semibold">Features:</span>{" "}
                      {d.features.join(", ")}
                    </p>
                  )}

                  <div className="flex gap-3">
                    <button
                      onClick={() => handleEdit(d)}
                      className="bg-yellow-500 hover:bg-yellow-600 px-4 py-2 rounded font-semibold"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(d.id)}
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
