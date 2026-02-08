"use client";

import { Subject, Topic } from "@prisma/client";
import { useState } from "react";

interface UploadQuizzesFormProps {
    subjects: (Subject & { topics: Topic[] })[];
}

export default function UploadQuizzesForm({ subjects }: UploadQuizzesFormProps) {
    const [selectedSubjectId, setSelectedSubjectId] = useState("");
    const [topicOptions, setTopicOptions] = useState<Topic[]>([]);
    const [questionCount, setQuestionCount] = useState(1);
    const [questions, setQuestions] = useState<any[]>([{ id: 0 }]);

    const handleSubjectChange = (subjectId: string) => {
        setSelectedSubjectId(subjectId);
        const subject = subjects.find((s) => s.id === subjectId);
        setTopicOptions(subject?.topics || []);
    };

    const handleAddQuestion = () => {
        setQuestions([...questions, { id: questions.length }]);
    };

    const handleRemoveQuestion = (index: number) => {
        setQuestions(questions.filter((_, i) => i !== index));
    };

    const updateQuestion = (index: number, key: string, value: any) => {
        const updated = [...questions];
        updated[index] = { ...updated[index], [key]: value };
        setQuestions(updated);
    };

    return (
        <form action="/api/upload/quizzes" method="POST" className="space-y-8">
            {/* Quiz Details */}
            <div>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Quiz Details</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Title */}
                    <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Quiz Title <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            name="title"
                            required
                            placeholder="e.g., Calculus Chapter 1 Quiz"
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
                            onChange={(e) => handleSubjectChange(e.target.value)}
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

                    {/* Topic */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Topic (Optional)
                        </label>
                        <select
                            name="topicId"
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        >
                            <option value="">Select a subject first</option>
                            {topicOptions.map((topic) => (
                                <option key={topic.id} value={topic.id}>
                                    {topic.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Quiz Type */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Quiz Type <span className="text-red-500">*</span>
                        </label>
                        <select
                            name="quizType"
                            required
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        >
                            <option value="TOPIC">Topic-based Quiz</option>
                            <option value="RANDOM">Random Questions</option>
                        </select>
                    </div>

                    {/* Duration */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Duration (minutes)
                        </label>
                        <input
                            type="number"
                            name="duration"
                            min="5"
                            max="180"
                            placeholder="e.g., 30"
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        />
                    </div>
                </div>
            </div>

            {/* Questions Section */}
            <div>
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-semibold text-gray-900">Questions ({questions.length})</h2>
                    <button
                        type="button"
                        onClick={handleAddQuestion}
                        className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium transition text-sm"
                    >
                        + Add Question
                    </button>
                </div>

                <div className="space-y-6">
                    {questions.map((question, index) => (
                        <div key={index} className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-lg font-semibold text-gray-900">Question {index + 1}</h3>
                                {questions.length > 1 && (
                                    <button
                                        type="button"
                                        onClick={() => handleRemoveQuestion(index)}
                                        className="text-red-600 hover:text-red-800 text-sm font-medium"
                                    >
                                        Remove
                                    </button>
                                )}
                            </div>

                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Question Text <span className="text-red-500">*</span>
                                    </label>
                                    <textarea
                                        name={`questions[${index}][text]`}
                                        required
                                        rows={3}
                                        placeholder="Enter your question here..."
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                    ></textarea>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Question Type <span className="text-red-500">*</span>
                                        </label>
                                        <select
                                            name={`questions[${index}][type]`}
                                            required
                                            defaultValue="MCQ"
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                        >
                                            <option value="MCQ">Multiple Choice</option>
                                            <option value="TRUE_FALSE">True/False</option>
                                            <option value="SHORT_ANSWER">Short Answer</option>
                                        </select>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Points <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                            type="number"
                                            name={`questions[${index}][points]`}
                                            required
                                            min="1"
                                            defaultValue="1"
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Answer Options (for MCQ)
                                    </label>
                                    <div className="space-y-2">
                                        {["A", "B", "C", "D"].map((opt) => (
                                            <input
                                                key={opt}
                                                type="text"
                                                name={`questions[${index}][options][${opt}]`}
                                                placeholder={`Option ${opt}`}
                                                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                                            />
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Correct Answer <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        name={`questions[${index}][answer]`}
                                        required
                                        placeholder="Enter the correct answer"
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                    />
                                    <p className="text-xs text-gray-500 mt-1">For MCQ, enter the option letter (A, B, C, or D)</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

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
                    Create Quiz
                </button>
            </div>
        </form>
    );
}
