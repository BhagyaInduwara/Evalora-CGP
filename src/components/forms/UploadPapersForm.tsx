"use client";

import { useState } from "react";

interface UploadPapersFormProps {
    subjects: any[];
}

export default function UploadPapersForm({ subjects }: UploadPapersFormProps) {
    const [mcqCount, setMcqCount] = useState(0);
    const [mcqMarks, setMcqMarks] = useState(1);
    const [essayCount, setEssayCount] = useState(0);
    const [essayMarks, setEssayMarks] = useState(10);
    const [showQuestions, setShowQuestions] = useState(false);
    const [selectedSubjectId, setSelectedSubjectId] = useState("");

    const totalMarks = mcqCount * mcqMarks + essayCount * essayMarks;
    const totalQuestions = mcqCount + essayCount;

    const handleGenerateQuestions = () => {
        if (totalQuestions === 0) {
            alert("Please set at least one question type count");
            return;
        }
        setShowQuestions(true);
    };

    const renderQuestionFields = () => {
        const questions = [];
        let questionNumber = 1;

        // MCQ Questions
        for (let i = 0; i < mcqCount; i++) {
            questions.push(
                <div key={`mcq-${i}`} className="bg-white rounded-lg p-4 mb-4 border border-gray-200">
                    <h4 className="font-semibold text-gray-900 mb-3">Question {questionNumber}</h4>
                    <input type="hidden" name={`questions[${questionNumber}][type]`} value="MCQ" />
                    <input type="hidden" name={`questions[${questionNumber}][points]`} value={mcqMarks} />
                    <input type="hidden" name={`questions[${questionNumber}][number]`} value={questionNumber} />

                    <div className="mb-3">
                        <label className="block text-sm font-medium text-gray-700 mb-2">Question Text *</label>
                        <textarea
                            name={`questions[${questionNumber}][text]`}
                            required
                            rows={2}
                            placeholder="Enter the question..."
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                        ></textarea>
                    </div>

                    <div className="grid grid-cols-2 gap-2 mb-3">
                        {["A", "B", "C", "D"].map((option, idx) => (
                            <div key={option}>
                                <label className="block text-xs font-medium text-gray-700 mb-1">Option {option} *</label>
                                <input
                                    type="text"
                                    name={`questions[${questionNumber}][option${option}]`}
                                    required
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                                />
                            </div>
                        ))}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Correct Answer *</label>
                        <select name={`questions[${questionNumber}][answer]`} required className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm">
                            <option value="">Select correct answer</option>
                            <option value="A">A</option>
                            <option value="B">B</option>
                            <option value="C">C</option>
                            <option value="D">D</option>
                        </select>
                    </div>
                </div>
            );
            questionNumber++;
        }

        // Essay Questions
        for (let i = 0; i < essayCount; i++) {
            questions.push(
                <div key={`essay-${i}`} className="bg-white rounded-lg p-4 mb-4 border border-gray-200">
                    <h4 className="font-semibold text-gray-900 mb-3">Question {questionNumber}</h4>
                    <input type="hidden" name={`questions[${questionNumber}][type]`} value="ESSAY" />
                    <input type="hidden" name={`questions[${questionNumber}][points]`} value={essayMarks} />
                    <input type="hidden" name={`questions[${questionNumber}][number]`} value={questionNumber} />

                    <div className="mb-3">
                        <label className="block text-sm font-medium text-gray-700 mb-2">Question Text *</label>
                        <textarea
                            name={`questions[${questionNumber}][text]`}
                            required
                            rows={3}
                            placeholder="Enter the essay question..."
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                        ></textarea>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Model Answer / Marking Scheme (Optional)</label>
                        <textarea
                            name={`questions[${questionNumber}][modelAnswer]`}
                            rows={4}
                            placeholder="Enter the model answer or marking criteria..."
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                        ></textarea>
                    </div>
                </div>
            );
            questionNumber++;
        }

        return questions;
    };

    return (
        <form action="/api/upload/papers" method="POST" className="space-y-8">
            {/* Paper Details */}
            <div>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Paper Details</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Title */}
                    <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Paper Title <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            name="title"
                            required
                            placeholder="e.g., Mathematics Term 1 Past Paper 2025"
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        />
                    </div>

                    {/* Subject */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Subject <span className="text-red-500">*</span>
                        </label>
                        <select
                            name="subjectId"
                            required
                            value={selectedSubjectId}
                            onChange={(e) => setSelectedSubjectId(e.target.value)}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        >
                            <option value="">Select a subject</option>
                            {subjects.map((subject) => (
                                <option key={subject.id} value={subject.id}>
                                    {subject.name} (Grade {subject.grade})
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Term */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Term <span className="text-red-500">*</span>
                        </label>
                        <select
                            name="term"
                            required
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        >
                            <option value="">Select term</option>
                            <option value="Term 1">Term 1</option>
                            <option value="Term 2">Term 2</option>
                            <option value="Term 3">Term 3</option>
                            <option value="Annual">Annual Exam</option>
                        </select>
                    </div>

                    {/* Grade */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Grade <span className="text-red-500">*</span>
                        </label>
                        <select
                            name="grade"
                            required
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        >
                            <option value="">Select grade</option>
                            {[6, 7, 8, 9, 10, 11, 12, 13].map((g) => (
                                <option key={g} value={g}>
                                    Grade {g}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Duration */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Duration (minutes) <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="number"
                            name="duration"
                            required
                            min="30"
                            max="300"
                            placeholder="e.g., 180"
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        />
                    </div>

                    {/* Model Paper */}
                    <div className="md:col-span-2">
                        <label className="flex items-center space-x-3">
                            <input
                                type="checkbox"
                                name="isModelPaper"
                                value="true"
                                className="w-5 h-5 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
                            />
                            <span className="text-sm font-medium text-gray-700">
                                This is a model paper (for Grade 11 students)
                            </span>
                        </label>
                    </div>
                </div>
            </div>

            {/* Paper Structure */}
            <div>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Paper Structure</h2>
                <p className="text-sm text-gray-600 mb-4">Define how many questions of each type this paper will have</p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    {/* MCQ Count */}
                    <div className="bg-blue-50 rounded-lg p-6 border border-blue-200">
                        <h3 className="text-lg font-semibold text-gray-900 mb-4">Multiple Choice Questions</h3>
                        <div className="space-y-3">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Number of MCQs *</label>
                                <input
                                    type="number"
                                    min="0"
                                    value={mcqCount}
                                    onChange={(e) => setMcqCount(parseInt(e.target.value) || 0)}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Marks per MCQ *</label>
                                <input
                                    type="number"
                                    min="1"
                                    value={mcqMarks}
                                    onChange={(e) => setMcqMarks(parseInt(e.target.value) || 1)}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Essay Count */}
                    <div className="bg-purple-50 rounded-lg p-6 border border-purple-200">
                        <h3 className="text-lg font-semibold text-gray-900 mb-4">Essay Questions</h3>
                        <div className="space-y-3">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Number of Essays *</label>
                                <input
                                    type="number"
                                    min="0"
                                    value={essayCount}
                                    onChange={(e) => setEssayCount(parseInt(e.target.value) || 0)}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Marks per Essay *</label>
                                <input
                                    type="number"
                                    min="1"
                                    value={essayMarks}
                                    onChange={(e) => setEssayMarks(parseInt(e.target.value) || 10)}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Total Marks Display */}
                <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-6 border border-green-200">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-600 mb-1">Total Marks</p>
                            <p className="text-3xl font-bold text-green-700">{totalMarks}</p>
                        </div>
                        <div className="text-right">
                            <p className="text-sm text-gray-600 mb-1">Total Questions</p>
                            <p className="text-3xl font-bold text-blue-700">{totalQuestions}</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Questions Section */}
            {showQuestions && (
                <div>
                    <h2 className="text-xl font-semibold text-gray-900 mb-4">Paper Questions</h2>
                    <div className="space-y-6" id="questions-container">
                        {renderQuestionFields()}
                    </div>
                </div>
            )}

            {!showQuestions && totalQuestions > 0 && (
                <div className="text-center">
                    <button
                        type="button"
                        onClick={handleGenerateQuestions}
                        className="px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium transition"
                    >
                        Generate Question Fields
                    </button>
                </div>
            )}

            {/* Submit Buttons */}
            <div className="flex items-center justify-end space-x-4 pt-6 border-t border-gray-200">
                <a
                    href="/dashboard/upload"
                    className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 font-medium transition"
                >
                    Cancel
                </a>
                <button
                    type="submit"
                    className="px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-medium transition"
                >
                    Upload Paper
                </button>
            </div>
        </form>
    );
}
