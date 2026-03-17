"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import Cookies from "js-cookie";
import { DOMAIN } from "@/src/env";
import Image from "next/image";

interface TeamMember {
  id: number;
  name: string;
  role: string;
  description: string;
  imageUrl: string;
}

const API_URL = DOMAIN ? `${DOMAIN}/api/admin/our-team` : "";

export default function AdminTeam() {
  const [team, setTeam] = useState<TeamMember[]>([]);
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState<TeamMember | null>(null);
  const [error, setError] = useState("");
  const [teamCount, setTeamCount] = useState(0);

  const [form, setForm] = useState({
    name: "",
    role: "",
    description: "",
    image: null as File | null,
  });

  /* ================= FETCH TEAM ================= */
  const fetchTeam = async () => {
    setLoading(true);
    setError("");
    try {
      if (!API_URL) throw new Error("NEXT_PUBLIC_DOMAIN is not configured");
      const token = Cookies.get("adminToken");
      if (!token) throw new Error("Admin token missing");
      const res = await axios.get(API_URL, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setTeam(res.data.data);
    } catch (err) {
      console.error(err);
      if (axios.isAxiosError(err)) {
        const backendMessage =
          (err.response?.data as { message?: string } | undefined)?.message ||
          "";
        setError(
          backendMessage ||
            `Failed to load team members (status: ${err.response?.status ?? "unknown"})`,
        );
      } else if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Failed to load team members");
      }
    }
    setLoading(false);
  };

  const fetchCount = async () => {
    try {
      if (!API_URL) throw new Error("NEXT_PUBLIC_DOMAIN is not configured");
      const token = Cookies.get("adminToken");
      if (!token) throw new Error("Admin token missing");
      const res = await axios.get(`${API_URL}/count`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setTeamCount(res.data.data);
    } catch (err) {
      console.error(err);
      if (axios.isAxiosError(err)) {
        const backendMessage =
          (err.response?.data as { message?: string } | undefined)?.message ||
          "";
        setError(
          backendMessage ||
            `Failed to load team count (status: ${err.response?.status ?? "unknown"})`,
        );
      } else if (err instanceof Error) {
        setError(err.message);
      }
    }
  };

  useEffect(() => {
    fetchTeam();
    fetchCount();
  }, []);

  /* ================= HANDLERS ================= */
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      setForm({ ...form, image: e.target.files[0] });
    }
  };

  const handleSubmit = async () => {
    if (!form.name.trim() || !form.role.trim() || !form.description.trim()) {
      alert("Please fill all fields");
      return;
    }

    const formData = new FormData();
    formData.append(
      "team",
      JSON.stringify({
        name: form.name,
        role: form.role,
        description: form.description,
      }),
    );
    if (form.image) formData.append("image", form.image);

    try {
      const token = Cookies.get("adminToken");
      if (!token) throw new Error("No admin token");

      if (selected) {
        // Update existing member
        await axios.put(`${API_URL}/${selected.id}`, formData, {
          headers: { Authorization: `Bearer ${token}` },
        });
        alert("Team member updated successfully!");
      } else {
        // Create new member
        await axios.post(API_URL, formData, {
          headers: { Authorization: `Bearer ${token}` },
        });
        alert("Team member created successfully!");
      }

      // Reset form
      setForm({ name: "", role: "", description: "", image: null });
      setSelected(null);
      fetchTeam();
      fetchCount();
    } catch (err) {
      console.error(err);
      alert("Failed to save team member");
    }
  };

  const handleEdit = (member: TeamMember) => {
    setSelected(member);
    setForm({
      name: member.name,
      role: member.role,
      description: member.description,
      image: null,
    });
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this member?")) return;

    try {
      const token = Cookies.get("adminToken");
      await axios.delete(`${API_URL}/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchTeam();
      fetchCount();
      alert("Team member deleted!");
    } catch (err) {
      console.error(err);
      alert("Failed to delete team member");
    }
  };

  /* ================= UI ================= */
  return (
    <div className="min-h-screen bg-white text-black p-6">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl font-bold mb-4">Team Management</h1>
        <p className="text-gray-600 mb-6">Total Team Members: {teamCount}</p>

        {error && (
          <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-md">
            {error}
          </div>
        )}

        {/* ================= FORM ================= */}
        <div className="border-2 border-gray-300 p-8 rounded-xl bg-white shadow-sm mb-10">
          <h2 className="text-2xl font-bold mb-6">
            {selected ? "Edit Team Member" : "Add New Team Member"}
          </h2>

          <input
            type="text"
            value={form.name}
            placeholder="Name"
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="border-2 border-gray-300 p-4 text-lg w-full mb-4 rounded focus:outline-none focus:border-blue-500"
          />

          <input
            type="text"
            value={form.role}
            placeholder="Role"
            onChange={(e) => setForm({ ...form, role: e.target.value })}
            className="border-2 border-gray-300 p-4 text-lg w-full mb-4 rounded focus:outline-none focus:border-blue-500"
          />

          <textarea
            value={form.description}
            placeholder="Description"
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="border-2 border-gray-300 p-4 text-lg w-full mb-4 rounded focus:outline-none focus:border-blue-500"
          />

          <div className="mb-6">
            <label className="font-semibold block mb-2 text-lg">Image:</label>
            <input
              type="file"
              onChange={handleFileChange}
              className="border-2 border-gray-300 p-3 w-full rounded"
            />
            {form.image && (
              <p className="text-sm text-gray-600 mt-2">
                {form.image.name} selected
              </p>
            )}
          </div>

          <div className="flex gap-4">
            <button
              onClick={handleSubmit}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded font-semibold text-lg"
            >
              {selected ? "Update Member" : "Create Member"}
            </button>

            {selected && (
              <button
                onClick={() => {
                  setSelected(null);
                  setForm({ name: "", role: "", description: "", image: null });
                }}
                className="bg-gray-400 hover:bg-gray-500 text-white px-6 py-3 rounded font-semibold text-lg"
              >
                Cancel
              </button>
            )}
          </div>
        </div>

        {/* ================= LIST ================= */}
        <div>
          <h2 className="text-2xl font-bold mb-6">
            Team Members ({team.length})
          </h2>

          {loading ? (
            <p className="text-gray-600">Loading team members...</p>
          ) : team.length === 0 ? (
            <div className="text-center py-10 bg-gray-100 rounded-lg">
              No team members yet. Add one to get started!
            </div>
          ) : (
            <div className="space-y-5">
              {team.map((member) => (
                <div
                  key={member.id}
                  className="border-2 border-gray-300 p-6 rounded-xl shadow-sm hover:shadow-md transition flex items-center gap-4"
                >
                  <Image
                    height={100}
                    width={100}
                    src={member.imageUrl}
                    alt={member.name}
                    className="w-20 h-20 object-cover rounded-full"
                  />
                  <div className="flex-1">
                    <h3 className="font-bold text-xl">{member.name}</h3>
                    <p className="text-gray-600">{member.role}</p>
                    <p className="mt-1">{member.description}</p>
                  </div>
                  <div className="flex flex-col gap-2">
                    <button
                      onClick={() => handleEdit(member)}
                      className="bg-yellow-500 hover:bg-yellow-600 px-4 py-2 rounded font-semibold"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(member.id)}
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
