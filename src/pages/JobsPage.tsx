import React, { useState } from "react";
import { Plus } from "lucide-react";
import { useApp } from "../context/AppContext";
import JobCard from "../components/JobCard";

export default function JobsPage() {
  const { state, dispatch } = useApp();
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [requirements, setRequirements] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newJob = {
      id: crypto.randomUUID(),
      title,
      description,
      requirements: requirements.split("\n").filter(Boolean),
      createdAt: new Date().toISOString(),
      status: "active" as const,
    };
    dispatch({ type: "ADD_JOB", payload: newJob });
    setShowForm(false);
    setTitle("");
    setDescription("");
    setRequirements("");
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
        <h1 className="text-3xl font-extrabold text-gray-900 mb-4 sm:mb-0">
          Job Postings
        </h1>
        <button
          onClick={() => setShowForm(true)}
          className="inline-flex items-center px-5 py-2.5 rounded-lg bg-green-600 text-white text-sm font-medium shadow-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition"
        >
          <Plus className="h-5 w-5 mr-2" />
          Add Job
        </button>
      </div>

      {showForm && (
        <div className="mb-8 bg-white rounded-xl shadow-lg p-6 border border-gray-200 transition-transform transform hover:scale-[1.01]">
          <form onSubmit={handleSubmit}>
            <div className="space-y-5">
              <div>
                <label
                  htmlFor="title"
                  className="block text-sm font-semibold text-gray-700"
                >
                  Job Title
                </label>
                <input
                  type="text"
                  id="title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="mt-2 block w-full rounded-lg border border-gray-300 shadow-sm px-4 py-2 focus:border-green-500 focus:ring-2 focus:ring-green-200 placeholder-gray-400 transition"
                  placeholder="e.g. Frontend Developer"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="description"
                  className="block text-sm font-semibold text-gray-700"
                >
                  Description
                </label>
                <textarea
                  id="description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={4}
                  className="mt-2 block w-full rounded-lg border border-gray-300 shadow-sm px-4 py-2 focus:border-green-500 focus:ring-2 focus:ring-green-200 placeholder-gray-400 transition"
                  placeholder="Write a brief job description..."
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="requirements"
                  className="block text-sm font-semibold text-gray-700"
                >
                  Requirements (one per line)
                </label>
                <textarea
                  id="requirements"
                  value={requirements}
                  onChange={(e) => setRequirements(e.target.value)}
                  rows={4}
                  className="mt-2 block w-full rounded-lg border border-gray-300 shadow-sm px-4 py-2 focus:border-green-500 focus:ring-2 focus:ring-green-200 placeholder-gray-400 transition"
                  placeholder="e.g. React, TypeScript, Tailwind CSS"
                  required
                />
              </div>

              <div className="flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="px-5 py-2 rounded-lg border border-gray-300 text-gray-700 text-sm font-medium hover:bg-gray-100 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-green-600 text-white text-sm font-medium shadow-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition"
                >
                  Create Job
                </button>
              </div>
            </div>
          </form>
        </div>
      )}

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {state.jobs.map((job) => (
          <JobCard key={job.id} job={job} />
        ))}
      </div>
    </div>
  );
}
