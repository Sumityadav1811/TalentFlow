import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { Plus } from "lucide-react";
import { useApp } from "../context/AppContext";
import CandidateList from "../components/CandidateList";
import AddCandidateModal from "../components/AddCandidateModal";
import { CandidateStatus } from "../types";

export default function JobDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const { state, dispatch } = useApp();
  const [showAddCandidate, setShowAddCandidate] = useState(false);

  const job = state.jobs.find((j) => j.id === id);
  const candidates = state.candidates.filter((c) => c.jobId === id);

  if (!job) return <div className="p-6 text-gray-700">Job not found</div>;

  const handleStatusChange = (
    candidateId: string,
    newStatus: CandidateStatus
  ) => {
    const candidate = candidates.find((c) => c.id === candidateId);
    if (candidate) {
      dispatch({
        type: "UPDATE_CANDIDATE",
        payload: { ...candidate, status: newStatus },
      });
    }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* Job Info */}
      <div className="mb-8 bg-white p-6 rounded-2xl shadow-lg border border-gray-200 transition-transform transform hover:scale-[1.02] hover:shadow-xl">
        <h1 className="text-3xl font-extrabold text-gray-900">{job.title}</h1>
        <p className="mt-3 text-gray-700 leading-relaxed">{job.description}</p>
        <div className="mt-5">
          <h2 className="text-lg font-semibold text-gray-900">Requirements:</h2>
          <ul className="mt-2 list-disc list-inside text-gray-700 space-y-1">
            {job.requirements.map((req, index) => (
              <li key={index}>{req}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Candidates Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-4 sm:mb-0">
          Candidates
        </h2>
        <button
          onClick={() => setShowAddCandidate(true)}
          className="inline-flex items-center px-5 py-2.5 rounded-lg bg-green-600 text-white text-sm font-medium shadow-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-transform transform hover:scale-105"
        >
          <Plus className="h-5 w-5 mr-2" />
          Add Candidate
        </button>
      </div>

      {/* Candidate List */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {candidates.length > 0 ? (
          candidates.map((candidate) => (
            <div
              key={candidate.id}
              className="bg-white p-4 rounded-xl shadow border border-gray-200 hover:shadow-lg transition-transform transform hover:scale-[1.02]"
            >
              <h3 className="text-lg font-semibold text-gray-900">
                {candidate.name}
              </h3>
              <p className="text-gray-600 mt-1">{candidate.email}</p>
              <div className="mt-3 flex items-center justify-between">
                <span
                  className={`px-3 py-1 rounded-full text-sm font-medium ${
                    candidate.status === "active"
                      ? "bg-green-100 text-green-800"
                      : candidate.status === "interview"
                      ? "bg-yellow-100 text-yellow-800"
                      : "bg-gray-100 text-gray-800"
                  }`}
                >
                  {candidate.status}
                </span>
              </div>
            </div>
          ))
        ) : (
          <p className="text-gray-600 col-span-full">No candidates yet.</p>
        )}
      </div>

      {/* Add Candidate Modal */}
      {showAddCandidate && (
        <AddCandidateModal
          jobId={id!}
          onClose={() => setShowAddCandidate(false)}
        />
      )}
    </div>
  );
}
