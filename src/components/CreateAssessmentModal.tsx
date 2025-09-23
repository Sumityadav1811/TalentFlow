import React, { useState } from "react";
import { X, Plus, Trash2 } from "lucide-react";
import { useApp } from "../context/AppContext";
import { Question } from "../types";

interface CreateAssessmentModalProps {
  onClose: () => void;
}

export default function CreateAssessmentModal({
  onClose,
}: CreateAssessmentModalProps) {
  const { state, dispatch } = useApp();
  const [title, setTitle] = useState("");
  const [selectedJobId, setSelectedJobId] = useState("");
  const [timeLimit, setTimeLimit] = useState("30");
  const [questions, setQuestions] = useState<
    Array<{ question: string; options: string[]; correctAnswer: number }>
  >([{ question: "", options: ["", "", "", ""], correctAnswer: 0 }]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newAssessment = {
      id: crypto.randomUUID(),
      jobId: selectedJobId,
      title,
      timeLimit: parseInt(timeLimit),
      questions: questions.map((q) => ({
        ...q,
        id: crypto.randomUUID(),
        jobId: selectedJobId,
      })),
    };
    dispatch({ type: "ADD_ASSESSMENT", payload: newAssessment });
    onClose();
  };

  const addQuestion = () =>
    setQuestions([
      ...questions,
      { question: "", options: ["", "", "", ""], correctAnswer: 0 },
    ]);
  const removeQuestion = (index: number) =>
    setQuestions(questions.filter((_, i) => i !== index));
  const updateQuestion = (index: number, field: string, value: string) =>
    setQuestions(
      questions.map((q, i) => (i === index ? { ...q, [field]: value } : q))
    );
  const updateOption = (qIndex: number, oIndex: number, value: string) =>
    setQuestions(
      questions.map((q, i) =>
        i === qIndex
          ? {
              ...q,
              options: q.options.map((opt, j) => (j === oIndex ? value : opt)),
            }
          : q
      )
    );

  return (
    <div className="fixed inset-0 bg-gray-800 bg-opacity-70 flex items-center justify-center p-4 overflow-y-auto z-50">
      <div className="bg-white rounded-2xl max-w-3xl w-full p-6 shadow-lg">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-semibold text-gray-900">
            Create Assessment
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Title & Job */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Assessment Title
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="mt-1 block w-full rounded-lg border border-gray-300 shadow-sm focus:border-green-500 focus:ring-2 focus:ring-green-200 transition"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Select Job
              </label>
              <select
                value={selectedJobId}
                onChange={(e) => setSelectedJobId(e.target.value)}
                className="mt-1 block w-full rounded-lg border border-gray-300 shadow-sm focus:border-green-500 focus:ring-2 focus:ring-green-200 transition"
                required
              >
                <option value="">Select a job...</option>
                {state.jobs.map((job) => (
                  <option key={job.id} value={job.id}>
                    {job.title}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Time Limit */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Time Limit (minutes)
            </label>
            <input
              type="number"
              value={timeLimit}
              onChange={(e) => setTimeLimit(e.target.value)}
              min="1"
              className="mt-1 block w-32 rounded-lg border border-gray-300 shadow-sm focus:border-green-500 focus:ring-2 focus:ring-green-200 transition"
              required
            />
          </div>

          {/* Questions */}
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-medium text-gray-900">Questions</h3>
              <button
                type="button"
                onClick={addQuestion}
                className="inline-flex items-center px-3 py-1.5 rounded-md bg-green-100 text-green-600 text-sm font-medium hover:bg-green-200 transition"
              >
                <Plus className="h-4 w-4 mr-1" />
                Add Question
              </button>
            </div>

            {questions.map((q, questionIndex) => (
              <div
                key={questionIndex}
                className="border rounded-xl p-4 space-y-3"
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <label className="block text-sm font-medium text-gray-700">
                      Question {questionIndex + 1}
                    </label>
                    <input
                      type="text"
                      value={q.question}
                      onChange={(e) =>
                        updateQuestion(
                          questionIndex,
                          "question",
                          e.target.value
                        )
                      }
                      className="mt-1 block w-full rounded-lg border border-gray-300 shadow-sm focus:border-green-500 focus:ring-2 focus:ring-green-200 transition"
                      required
                    />
                  </div>
                  {questions.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeQuestion(questionIndex)}
                      className="ml-2 text-red-600 hover:text-red-700 transition"
                    >
                      <Trash2 className="h-5 w-5" />
                    </button>
                  )}
                </div>

                {/* Options */}
                <div className="space-y-2">
                  {q.options.map((option, optionIndex) => (
                    <div key={optionIndex} className="flex items-center gap-2">
                      <input
                        type="radio"
                        name={`correct-${questionIndex}`}
                        checked={q.correctAnswer === optionIndex}
                        onChange={() =>
                          updateQuestion(
                            questionIndex,
                            "correctAnswer",
                            optionIndex.toString()
                          )
                        }
                        className="accent-green-500"
                        required
                      />
                      <input
                        type="text"
                        value={option}
                        onChange={(e) =>
                          updateOption(
                            questionIndex,
                            optionIndex,
                            e.target.value
                          )
                        }
                        placeholder={`Option ${optionIndex + 1}`}
                        className="flex-1 rounded-lg border border-gray-300 shadow-sm focus:border-green-500 focus:ring-2 focus:ring-green-200 transition"
                        required
                      />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Buttons */}
          <div className="flex justify-end space-x-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg border border-gray-300 text-sm font-medium text-gray-700 hover:bg-gray-50 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-green-600 text-white text-sm font-medium hover:bg-green-700 shadow transition"
            >
              Create Assessment
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
