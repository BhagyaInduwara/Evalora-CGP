"use client";

import { Quiz, Subject, Topic } from "@prisma/client";
import { useState } from "react";

interface ExtendedQuiz extends Quiz {
    subject: Subject;
    topic: Topic | null;
    questions?: any[]; // For active quiz view
}

interface QuizzesViewProps {
    quizzes: ExtendedQuiz[];
}

export default function QuizzesView({ quizzes }: QuizzesViewProps) {
    const [activeQuiz, setActiveQuiz] = useState<ExtendedQuiz | null>(null);

    // Group quizzes by Subject
    const groupedBySubject = quizzes.reduce((acc, quiz) => {
        const subjectName = quiz.subject.name;
        if (!acc[subjectName]) {
            acc[subjectName] = {
                id: quiz.subject.id,
                name: subjectName,
                quizzes: []
            };
        }
        acc[subjectName].quizzes.push(quiz);
        return acc;
    }, {} as any);

    const subjectList = Object.values(groupedBySubject);

    if (activeQuiz) {
        return <ActiveQuiz quiz={activeQuiz} onBack={() => setActiveQuiz(null)} />;
    }

    if (subjectList.length === 0) {
        return (
            <div className="text-center py-20 bg-white rounded-xl shadow-sm border border-gray-100">
                <div className="text-5xl mb-4">📝</div>
                <h3 className="text-xl font-semibold text-gray-800">No quizzes found</h3>
                <p className="text-gray-600 mt-2">Check back later or contact your teachers.</p>
            </div>
        );
    }

    return (
        <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-8">Quizzes</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {subjectList.map((subject: any) => (
                    <div
                        key={subject.id}
                        className="bg-white rounded-xl shadow-md p-6 card-hover"
                    >
                        <div className="text-4xl mb-4">📚</div>
                        <h3 className="text-xl font-semibold text-gray-800 mb-2">{subject.name}</h3>
                        <p className="text-gray-600 mb-4">{subject.quizzes.length} Quizzes Available</p>
                        <div className="flex space-x-2">
                            <button
                                onClick={() => setActiveQuiz(subject.quizzes[0])}
                                className="flex-1 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition font-medium cursor-pointer"
                            >
                                Random Quiz
                            </button>
                            <button className="flex-1 bg-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-300 transition font-medium cursor-pointer">
                                By Topic
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

function ActiveQuiz({ quiz, onBack }: { quiz: ExtendedQuiz; onBack: () => void }) {
    // Mock questions for now - later we would fetch real questions for the specific quizId
    const questions = [
        {
            question: "Sample History Question 1",
            options: ["Option A", "Option B", "Option C", "Option D"],
            correct: 0,
        },
        {
            question: "Sample History Question 2",
            options: ["True", "False"],
            correct: 0,
        }
    ];

    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [score, setScore] = useState(0);
    const [showResults, setShowResults] = useState(false);
    const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);

    const handleAnswer = (index: number) => {
        if (selectedAnswer !== null) return;
        setSelectedAnswer(index);
        if (index === questions[currentQuestion].correct) {
            setScore(s => s + 1);
        }
        setTimeout(() => {
            if (currentQuestion < questions.length - 1) {
                setCurrentQuestion(c => c + 1);
                setSelectedAnswer(null);
            } else {
                setShowResults(true);
            }
        }, 1500);
    };

    if (showResults) {
        const percentage = Math.round((score / questions.length) * 100);
        return (
            <div className="max-w-2xl mx-auto">
                <div className="bg-white rounded-xl shadow-lg p-8 text-center">
                    <div className="text-6xl mb-4">{percentage >= 70 ? '🎉' : '📝'}</div>
                    <h2 className="text-3xl font-bold text-gray-800 mb-4">Quiz Complete!</h2>
                    <div className="text-5xl font-bold text-purple-600 mb-2">{percentage}%</div>
                    <p className="text-gray-600 mb-8">You scored {score} out of {questions.length}</p>
                    <div className="space-x-4">
                        <button
                            onClick={onBack}
                            className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition font-medium cursor-pointer"
                        >
                            Back to Quizzes
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    const q = questions[currentQuestion];

    return (
        <div className="max-w-3xl mx-auto">
            <div className="bg-white rounded-xl shadow-lg p-8">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-gray-800">{quiz.subject.name} Quiz</h2>
                    <span className="text-sm text-gray-600">
                        Question {currentQuestion + 1} of {questions.length}
                    </span>
                </div>

                <div className="mb-8">
                    <div className="w-full bg-gray-200 rounded-full h-2.5 mb-6">
                        <div
                            className="bg-purple-600 h-2.5 rounded-full transition-all"
                            style={{ width: `${((currentQuestion) / questions.length) * 100}%` }}
                        ></div>
                    </div>

                    <h3 className="text-xl font-semibold text-gray-800 mb-6">{q.question}</h3>

                    <div className="space-y-3">
                        {q.options.map((option, index) => {
                            let btnClass = "w-full text-left p-4 rounded-lg border-2 border-gray-200 hover:border-purple-500 hover:bg-purple-50 transition cursor-pointer";
                            if (selectedAnswer !== null) {
                                if (index === q.correct) btnClass = "w-full text-left p-4 rounded-lg border-2 bg-green-100 border-green-500 transition";
                                else if (index === selectedAnswer) btnClass = "w-full text-left p-4 rounded-lg border-2 bg-red-100 border-red-500 transition";
                            }

                            return (
                                <button
                                    key={index}
                                    onClick={() => handleAnswer(index)}
                                    className={btnClass}
                                    disabled={selectedAnswer !== null}
                                >
                                    <span className="font-medium">{String.fromCharCode(65 + index)}.</span> {option}
                                </button>
                            )
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
}
