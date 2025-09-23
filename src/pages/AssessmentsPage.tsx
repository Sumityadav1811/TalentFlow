import React, { useState } from "react";
import { Plus } from "lucide-react";
import { useApp } from "../context/AppContext";
import AssessmentCard from "../components/AssessmentCard";
import CreateAssessmentModal from "../components/CreateAssessmentModal";

export default function AssessmentsPage() {
  const { state } = useApp();
  const [showCreateModal, setShowCreateModal] = useState(false);

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
        <h1 className="text-3xl font-extrabold text-gray-900 mb-4 sm:mb-0">
          Job Assessments
        </h1>
        <button
          onClick={() => setShowCreateModal(true)}
          className="inline-flex items-center px-5 py-2.5 rounded-lg bg-green-600 text-white text-sm font-medium shadow-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-transform transform hover:scale-105"
        >
          <Plus className="h-5 w-5 mr-2" />
          Create Assessment
        </button>
      </div>

      {/* Assessments Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {state.assessments.length > 0 ? (
          state.assessments.map((assessment) => (
            <div
              key={assessment.id}
              className="bg-white rounded-2xl shadow-lg border border-gray-200 p-4 hover:shadow-xl transition-transform transform hover:scale-[1.02]"
            >
              <AssessmentCard assessment={assessment} />
            </div>
          ))
        ) : (
          <p className="text-gray-500 col-span-full text-center py-12">
            No assessments created yet.
          </p>
        )}
      </div>

      {/* Create Assessment Modal */}
      {showCreateModal && (
        <CreateAssessmentModal onClose={() => setShowCreateModal(false)} />
      )}
    </div>
  );
}
