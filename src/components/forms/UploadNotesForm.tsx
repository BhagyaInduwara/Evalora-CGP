"use client";

import { Subject } from "@prisma/client";
import { useState } from "react";

interface UploadNotesFormProps {
    subjects: Subject[];
}

export default function UploadNotesForm({ subjects }: UploadNotesFormProps) {
    const [selectedSubjectId, setSelectedSubjectId] = useState<string>("");
    const [topics, setTopics] = useState<any[]>([]);

    const handleSubjectChange = (subjectId: string) => {
        setSelectedSubjectId(subjectId);
        const subject = subjects.find((s) => s.id === subjectId);
        if (subject) {
            // Topics would be fetched from server in a real app
            setTopics([]);
        }
    };

    return (
        <form action="/api/upload/notes" method="POST">
            {/* Title */}
            <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                    Note Title <span className="text-red-500">*</span>
                </label>
                <input
                    type="text"
                    name="title"
                    required
                    placeholder="e.g., Introduction to Calculus"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
            </div>

            {/* Subject Selection */}
            <div className="mb-6">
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

            {/* Topic Selection */}
            <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                    Topic <span className="text-red-500">*</span>
                </label>
                <select
                    name="topicId"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                >
                    <option value="">Select a subject first</option>
                    {topics.map((topic) => (
                        <option key={topic.id} value={topic.id}>
                            {topic.name}
                        </option>
                    ))}
                </select>
            </div>

            {/* Content */}
            <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                    Note Content <span className="text-red-500">*</span>
                </label>
                <textarea
                    name="content"
                    required
                    rows={12}
                    placeholder="Write your notes here... You can use markdown formatting."
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent font-mono text-sm"
                />
                <p className="text-xs text-gray-500 mt-2">
                    Tip: You can use markdown formatting (e.g., **bold**, *italic*, # headings)
                </p>
            </div>

            {/* File Upload */}
            <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                    Attach File (Optional)
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-purple-400 transition">
                    <input
                        type="file"
                        name="file"
                        accept=".pdf,.doc,.docx,.ppt,.pptx"
                        className="hidden"
                        id="file-upload"
                    />
                    <label htmlFor="file-upload" className="cursor-pointer">
                        <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                        </svg>
                        <p className="mt-2 text-sm text-gray-600">
                            Click to upload or drag and drop
                        </p>
                        <p className="text-xs text-gray-500">PDF, DOC, DOCX, PPT, PPTX (max 10MB)</p>
                    </label>
                </div>
            </div>

            {/* Submit Buttons */}
            <div className="flex items-center justify-end space-x-4">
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
                    Upload Note
                </button>
            </div>
        </form>
    );
}
