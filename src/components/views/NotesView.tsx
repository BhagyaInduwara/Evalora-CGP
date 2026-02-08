"use client";

import { Note, Topic, Subject } from "@prisma/client";
import { useState } from "react";
import ReactMarkdown from 'react-markdown';

interface ExtendedNote extends Note {
    topic: Topic & {
        subject: Subject;
    };
    uploader: {
        name: string;
        role: string;
    };
}

interface NotesViewProps {
    notes: ExtendedNote[];
}

export default function NotesView({ notes }: NotesViewProps) {
    const [selectedSubjectId, setSelectedSubjectId] = useState<string | null>(null);
    const [selectedTopicId, setSelectedTopicId] = useState<string | null>(null);
    const [selectedNoteId, setSelectedNoteId] = useState<string | null>(null);

    // Group notes by Subject
    const groupedBySubject = notes.reduce((acc, note) => {
        const subjectName = note.topic.subject.name;
        const subjectId = note.topic.subject.id;
        if (!acc[subjectId]) {
            acc[subjectId] = {
                id: subjectId,
                name: subjectName,
                topics: {}
            };
        }

        const topicName = note.topic.name;
        const topicId = note.topic.id;
        if (!acc[subjectId].topics[topicId]) {
            acc[subjectId].topics[topicId] = {
                id: topicId,
                name: topicName,
                notes: []
            };
        }

        acc[subjectId].topics[topicId].notes.push(note);
        return acc;
    }, {} as any);

    const subjectList = Object.values(groupedBySubject);

    // Filtered data for detail views
    const activeSubject = subjectList.find((s: any) => s.id === selectedSubjectId) as any;
    const activeTopic = notes.find(n => n.topicId === selectedTopicId)?.topic;
    const topicNotes = notes.filter(n => n.topicId === selectedTopicId);
    const activeNote = notes.find(n => n.id === selectedNoteId);

    if (selectedNoteId && activeNote) {
        return (
            <div className="max-w-4xl mx-auto">
                <button
                    onClick={() => setSelectedNoteId(null)}
                    className="mb-6 flex items-center text-purple-600 hover:text-purple-700 font-medium cursor-pointer"
                >
                    ← Back to Topic
                </button>
                <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
                    <div className="mb-8 border-b pb-6">
                        <h2 className="text-4xl font-bold text-gray-900 mb-2">{activeNote.title}</h2>
                        <div className="flex items-center text-sm text-gray-500 space-x-4">
                            <span>By {activeNote.uploader.name}</span>
                            <span>•</span>
                            <span>{new Date(activeNote.createdAt).toLocaleDateString()}</span>
                        </div>
                    </div>
                    <div className="prose prose-purple max-w-none">
                        <ReactMarkdown>{activeNote.content}</ReactMarkdown>
                    </div>
                </div>
            </div>
        );
    }

    if (selectedTopicId && activeTopic) {
        return (
            <div>
                <button
                    onClick={() => setSelectedTopicId(null)}
                    className="mb-6 flex items-center text-purple-600 hover:text-purple-700 font-medium cursor-pointer"
                >
                    ← Back
                </button>
                <h2 className="text-3xl font-bold text-gray-800 mb-8">{activeTopic.name}</h2>
                <div className="grid grid-cols-1 gap-4">
                    {topicNotes.map((note) => (
                        <div
                            key={note.id}
                            onClick={() => setSelectedNoteId(note.id)}
                            className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:border-purple-300 hover:shadow-md transition cursor-pointer flex justify-between items-center"
                        >
                            <div>
                                <h3 className="text-lg font-semibold text-gray-800">{note.title}</h3>
                                <p className="text-sm text-gray-500">Uploaded on {new Date(note.createdAt).toLocaleDateString()}</p>
                            </div>
                            <div className="text-purple-600 font-medium">Read Note →</div>
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    if (selectedSubjectId && activeSubject) {
        return (
            <div>
                <button
                    onClick={() => setSelectedSubjectId(null)}
                    className="mb-6 flex items-center text-purple-600 hover:text-purple-700 font-medium cursor-pointer"
                >
                    ← Back to Subjects
                </button>
                <h2 className="text-3xl font-bold text-gray-800 mb-8">{activeSubject.name} Topics</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {Object.values(activeSubject.topics).map((topic: any) => (
                        <div
                            key={topic.id}
                            onClick={() => setSelectedTopicId(topic.id)}
                            className="bg-white p-6 rounded-xl shadow-md card-hover cursor-pointer border border-gray-100"
                        >
                            <div className="text-2xl mb-3">📁</div>
                            <h3 className="text-lg font-semibold text-gray-800 mb-1">{topic.name}</h3>
                            <p className="text-sm text-gray-600">{topic.notes.length} notes available</p>
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    if (subjectList.length === 0) {
        return (
            <div className="text-center py-20 bg-white rounded-xl shadow-sm border border-gray-100">
                <div className="text-5xl mb-4">📚</div>
                <h3 className="text-xl font-semibold text-gray-800">No notes found</h3>
                <p className="text-gray-600 mt-2">Check back later or contact your teachers.</p>
            </div>
        );
    }

    return (
        <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-8">Study Notes</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {subjectList.map((subject: any) => (
                    <div key={subject.id} className="bg-white rounded-xl shadow-md p-6 card-hover">
                        <div className="flex items-start justify-between mb-4">
                            <div>
                                <h3 className="text-xl font-semibold text-gray-800">{subject.name}</h3>
                                <p className="text-sm text-gray-600">{Object.keys(subject.topics).length} topics available</p>
                            </div>
                            <div className="text-3xl">📖</div>
                        </div>
                        <div className="space-y-2">
                            {Object.values(subject.topics).slice(0, 2).map((topic: any) => (
                                <div
                                    key={topic.id}
                                    onClick={() => setSelectedTopicId(topic.id)}
                                    className="p-3 bg-gray-50 rounded-lg hover:bg-purple-50 cursor-pointer transition"
                                >
                                    <div className="font-medium text-gray-800">{topic.name}</div>
                                    <div className="text-xs text-gray-600">
                                        {topic.notes.length} notes • Latest: {new Date(topic.notes[0].createdAt).toLocaleDateString()}
                                    </div>
                                </div>
                            ))}
                        </div>
                        <button
                            onClick={() => setSelectedSubjectId(subject.id)}
                            className="w-full mt-4 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition font-medium cursor-pointer"
                        >
                            View All Topics
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}
