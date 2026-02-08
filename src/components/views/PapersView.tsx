"use client";

import { Paper, Subject } from "@prisma/client";
import { useState } from "react";

interface ExtendedPaper extends Paper {
    subject: Subject;
    uploader: {
        name: string;
        role: string;
    };
}

interface PapersViewProps {
    papers: ExtendedPaper[];
}

export default function PapersView({ papers }: PapersViewProps) {
    const [selectedTerm, setSelectedTerm] = useState<{ subjectId: string, term: string } | null>(null);
    const [selectedPaperId, setSelectedPaperId] = useState<string | null>(null);

    // Group papers by Subject and then by Term
    const groupedData = papers.reduce((acc, paper) => {
        const subjectName = paper.subject.name;
        if (!acc[subjectName]) {
            acc[subjectName] = {
                id: paper.subject.id,
                name: subjectName,
                terms: {}
            };
        }

        const term = paper.term;
        if (!acc[subjectName].terms[term]) {
            acc[subjectName].terms[term] = {
                name: term,
                papers: []
            };
        }

        acc[subjectName].terms[term].papers.push(paper);
        return acc;
    }, {} as any);

    const subjectList = Object.values(groupedData);
    const modelPapers = papers.filter(p => p.isModelPaper);

    // Filtered data for detail views
    const activePaper = papers.find(p => p.id === selectedPaperId);
    const termPapers = papers.filter(p =>
        selectedTerm && p.subjectId === selectedTerm.subjectId && p.term === selectedTerm.term
    );

    if (selectedPaperId && activePaper) {
        const structure = activePaper.structure as any;
        return (
            <div className="max-w-3xl mx-auto">
                <button
                    onClick={() => setSelectedPaperId(null)}
                    className="mb-6 flex items-center text-purple-600 hover:text-purple-700 font-medium cursor-pointer"
                >
                    ← Back to Term
                </button>
                <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
                    <div className="flex justify-between items-start mb-8">
                        <div>
                            <h2 className="text-3xl font-bold text-gray-900 mb-2">{activePaper.title}</h2>
                            <p className="text-gray-600">{activePaper.subject.name} • {activePaper.term} • Grade {activePaper.grade}</p>
                        </div>
                        <div className="bg-purple-100 text-purple-700 px-4 py-2 rounded-full font-semibold text-sm">
                            {activePaper.totalMarks} Marks
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-6 mb-8">
                        <div className="bg-gray-50 p-4 rounded-xl text-center">
                            <div className="text-3xl mb-1">📝</div>
                            <div className="text-xl font-bold text-gray-800">{structure.mcqCount}</div>
                            <div className="text-sm text-gray-500">MCQs</div>
                        </div>
                        <div className="bg-gray-50 p-4 rounded-xl text-center">
                            <div className="text-3xl mb-1">✍️</div>
                            <div className="text-xl font-bold text-gray-800">{structure.essayCount}</div>
                            <div className="text-sm text-gray-500">Essay Questions</div>
                        </div>
                        <div className="bg-gray-50 p-4 rounded-xl text-center">
                            <div className="text-3xl mb-1">⏱️</div>
                            <div className="text-xl font-bold text-gray-800">{activePaper.duration} mins</div>
                            <div className="text-sm text-gray-500">Duration</div>
                        </div>
                        <div className="bg-gray-50 p-4 rounded-xl text-center">
                            <div className="text-3xl mb-1">✅</div>
                            <div className="text-xl font-bold text-gray-800">Pass: 50%</div>
                            <div className="text-sm text-gray-500">Required</div>
                        </div>
                    </div>

                    <button className="w-full bg-purple-600 text-white py-4 rounded-xl text-lg font-bold hover:bg-purple-700 transition shadow-lg hover:shadow-purple-500/30 cursor-pointer">
                        Start Paper Attempt Now
                    </button>
                </div>
            </div>
        );
    }

    if (selectedTerm) {
        return (
            <div>
                <button
                    onClick={() => setSelectedTerm(null)}
                    className="mb-6 flex items-center text-purple-600 hover:text-purple-700 font-medium cursor-pointer"
                >
                    ← Back to Subjects
                </button>
                <h2 className="text-3xl font-bold text-gray-800 mb-8">{selectedTerm.term} Papers</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {termPapers.map((paper) => (
                        <div
                            key={paper.id}
                            onClick={() => setSelectedPaperId(paper.id)}
                            className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:border-purple-300 hover:shadow-md transition cursor-pointer"
                        >
                            <div className="flex justify-between items-start mb-4">
                                <h3 className="text-lg font-semibold text-gray-800">{paper.title}</h3>
                                <div className="bg-gray-100 text-gray-600 px-3 py-1 rounded-md text-xs font-medium">
                                    Grade {paper.grade}
                                </div>
                            </div>
                            <div className="flex items-center text-sm text-gray-500 space-x-4 mb-4">
                                <span>{paper.duration} mins</span>
                                <span>•</span>
                                <span>{paper.totalMarks} marks</span>
                            </div>
                            <div className="text-purple-600 font-medium text-sm">View Details & Start →</div>
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    if (papers.length === 0) {
        return (
            <div className="text-center py-20 bg-white rounded-xl shadow-sm border border-gray-100">
                <div className="text-5xl mb-4">📄</div>
                <h3 className="text-xl font-semibold text-gray-800">No papers found</h3>
                <p className="text-gray-600 mt-2">Check back later or contact your teachers.</p>
            </div>
        );
    }

    return (
        <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-8">Past Papers</h2>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {subjectList.map((subject: any) => (
                    <div key={subject.id} className="bg-white rounded-xl shadow-md p-6">
                        <h3 className="text-lg font-semibold text-gray-800 mb-4">{subject.name}</h3>
                        <div className="space-y-3">
                            {Object.values(subject.terms).map((term: any) => (
                                <div key={term.name} className="border-l-4 border-purple-500 pl-3 group">
                                    <div className="font-medium text-gray-800">{term.name}</div>
                                    <div className="text-sm text-gray-600">{term.papers.length} papers available</div>
                                    <button
                                        onClick={() => setSelectedTerm({ subjectId: subject.id, term: term.name })}
                                        className="mt-2 text-sm text-purple-600 hover:text-purple-700 font-medium cursor-pointer"
                                    >
                                        View Papers →
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            {modelPapers.length > 0 && (
                <div className="mt-8 bg-gradient-to-r from-purple-100 to-pink-100 rounded-xl p-6">
                    <div className="flex items-center space-x-4">
                        <div className="text-4xl">🎓</div>
                        <div>
                            <h3 className="text-lg font-semibold text-gray-800">Model Papers</h3>
                            <p className="text-sm text-gray-600">
                                Special collection of model papers (Grade 11 & Advanced)
                            </p>
                        </div>
                        <button className="ml-auto bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 transition font-medium cursor-pointer">
                            Access Now
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
