import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

process.env.DATABASE_URL = "file:./dev.db"
const prisma = new PrismaClient()

async function main() {
    console.log('Seeding database...')

    // Hash password for demo users
    const hashedPassword = await bcrypt.hash('password', 10)

    // Update or create student
    const student = await prisma.user.upsert({
        where: { email: 'student@evalora.com' },
        update: {
            password: hashedPassword,
        },
        create: {
            email: 'student@evalora.com',
            name: 'Alex Johnson',
            password: hashedPassword,
            role: 'STUDENT',
            profile: {
                create: {
                    grade: 11,
                    subjects: JSON.stringify(["math", "physics", "chemistry", "english"]),
                    metaData: JSON.stringify({
                        recentScores: [85, 92, 78, 88, 95],
                        achievements: ["Quick Learner", "Perfect Score", "7-Day Streak"],
                    })
                }
            }
        },
    })

    // Update or create teacher
    const teacher = await prisma.user.upsert({
        where: { email: 'teacher@evalora.com' },
        update: {
            password: hashedPassword,
        },
        create: {
            email: 'teacher@evalora.com',
            name: 'Dr. Sarah Williams',
            password: hashedPassword,
            role: 'TEACHER',
            profile: {
                create: {
                    subjects: JSON.stringify(["math", "physics"]),
                    metaData: JSON.stringify({
                        students: 45,
                        pendingReviews: 12,
                        classAverage: 78.5
                    })
                }
            }
        },
    })

    // Create parent user
    const parent = await prisma.user.upsert({
        where: { email: 'parent@evalora.com' },
        update: {
            password: hashedPassword,
        },
        create: {
            email: 'parent@evalora.com',
            name: 'Jennifer Johnson',
            password: hashedPassword,
            role: 'PARENT',
            profile: {
                create: {
                    subjects: "[]",
                    metaData: JSON.stringify({})
                }
            }
        },
    })

    // Create admin user
    const admin = await prisma.user.upsert({
        where: { email: 'admin@evalora.com' },
        update: {
            password: hashedPassword,
        },
        create: {
            email: 'admin@evalora.com',
            name: 'Admin User',
            password: hashedPassword,
            role: 'ADMIN',
            profile: {
                create: {
                    subjects: "[]",
                    metaData: JSON.stringify({})
                }
            }
        },
    })

    console.log({ student, teacher, parent, admin })

    // Create sample subjects
    const subjects = await Promise.all([
        prisma.subject.upsert({
            where: { name_grade: { name: 'Mathematics', grade: 11 } },
            update: {},
            create: {
                name: 'Mathematics',
                grade: 11,
                description: 'Advanced mathematics including calculus and algebra'
            }
        }),
        prisma.subject.upsert({
            where: { name_grade: { name: 'Physics', grade: 11 } },
            update: {},
            create: {
                name: 'Physics',
                grade: 11,
                description: 'Study of matter, energy, and their interactions'
            }
        }),
        prisma.subject.upsert({
            where: { name_grade: { name: 'Chemistry', grade: 11 } },
            update: {},
            create: {
                name: 'Chemistry',
                grade: 11,
                description: 'Study of substances and their properties'
            }
        }),
        prisma.subject.upsert({
            where: { name_grade: { name: 'English', grade: 11 } },
            update: {},
            create: {
                name: 'English',
                grade: 11,
                description: 'Language and literature studies'
            }
        }),
        prisma.subject.upsert({
            where: { name_grade: { name: 'History', grade: 10 } },
            update: {},
            create: {
                name: 'History',
                grade: 10,
                description: 'World and Regional History'
            }
        }),
        prisma.subject.upsert({
            where: { name_grade: { name: 'Geography', grade: 10 } },
            update: {},
            create: {
                name: 'Geography',
                grade: 10,
                description: 'Physical and Human Geography'
            }
        }),
    ])

    console.log('Created subjects:', subjects.length)

    // Create sample topics for Mathematics
    const mathSubject = subjects[0]
    const historySubject = subjects[4]
    const geographySubject = subjects[5]
    
    const topics = await Promise.all([
        prisma.topic.create({
            data: {
                subjectId: mathSubject.id,
                name: 'Calculus',
                description: 'Differentiation and integration',
                order: 1
            }
        }),
        prisma.topic.create({
            data: {
                subjectId: mathSubject.id,
                name: 'Algebra',
                description: 'Equations and functions',
                order: 2
            }
        }),
        prisma.topic.create({
            data: {
                subjectId: mathSubject.id,
                name: 'Trigonometry',
                description: 'Study of triangles and angles',
                order: 3
            }
        }),
        prisma.topic.create({
            data: {
                subjectId: historySubject.id,
                name: 'Ancient Civilizations',
                description: 'Study of early human societies',
                order: 1
            }
        }),
        prisma.topic.create({
            data: {
                subjectId: geographySubject.id,
                name: 'World Continents and Climate Zones',
                description: 'Study of continents, countries, and climate patterns',
                order: 1
            }
        }),
    ])

    console.log('Created topics:', topics.length)

    // Create History Notes
    const historyTopic = topics[3]
    await prisma.note.create({
        data: {
            title: 'The Rise of the Egyptian Empire',
            content: '# Ancient Egypt\n\nThe civilization of ancient Egypt flourished for thousands of years along the Nile River in Northeast Africa. It is known for its monumental architecture, such as the Great Pyramids and the Sphinx, as well as its advanced system of writing known as hieroglyphics.\n\n## Key Periods\n- Early Dynastic Period\n- Old Kingdom\n- Middle Kingdom\n- New Kingdom',
            topicId: historyTopic.id,
            uploadedBy: teacher.id,
            isPublic: true
        }
    })

    // Create History Quiz
    await prisma.quiz.create({
        data: {
            title: 'History Intro Quiz',
            subjectId: historySubject.id,
            topicId: historyTopic.id,
            quizType: 'TOPIC',
            totalMarks: 10,
            duration: 15,
            uploadedBy: teacher.id,
            isPublic: true,
            questions: {
                create: [
                    {
                        questionNumber: 1,
                        questionText: 'On which continent is Egypt located?',
                        questionType: 'MCQ',
                        points: 5,
                        correctAnswer: 'A',
                        options: JSON.stringify(['Africa', 'Asia', 'Europe', 'South America'])
                    },
                    {
                        questionNumber: 2,
                        questionText: 'The Nile river was essential for Egyptian civilization.',
                        questionType: 'TRUE_FALSE',
                        points: 5,
                        correctAnswer: 'True'
                    }
                ]
            }
        }
    })

    // Create History Paper 1: 40 MCQs + 4 Essays
    const historyPaper1MCQs = Array.from({ length: 40 }, (_, i) => ({
        questionNumber: i + 1,
        questionText: `History MCQ Question ${i + 1}`,
        questionType: 'MCQ',
        points: 1,
        correctAnswer: 'A',
        modelAnswer: JSON.stringify({ A: 'Option A', B: 'Option B', C: 'Option C', D: 'Option D' })
    }))

    const historyPaper1Essays = Array.from({ length: 4 }, (_, i) => ({
        questionNumber: 40 + i + 1,
        questionText: `History Essay Question ${i + 1}`,
        questionType: 'ESSAY',
        points: 15,
        modelAnswer: 'This is a model answer for essay grading.'
    }))

    await prisma.paper.create({
        data: {
            title: 'History Mid-Term Paper (40 MCQ + 4 Essay)',
            subjectId: historySubject.id,
            term: 'Term 1',
            grade: 10,
            structure: JSON.stringify({ mcq: 40, essay: 4 }),
            totalMarks: 100,
            duration: 120,
            uploadedBy: teacher.id,
            isPublic: true,
            questions: {
                create: [...historyPaper1MCQs, ...historyPaper1Essays]
            }
        }
    })

    // Create History Paper 2: 50 MCQs + 4 Essays
    const historyPaper2MCQs = Array.from({ length: 50 }, (_, i) => ({
        questionNumber: i + 1,
        questionText: `Advanced History MCQ ${i + 1}`,
        questionType: 'MCQ',
        points: 1,
        correctAnswer: 'B',
        modelAnswer: JSON.stringify({ A: 'Option A', B: 'Option B', C: 'Option C', D: 'Option D' })
    }))

    const historyPaper2Essays = Array.from({ length: 4 }, (_, i) => ({
        questionNumber: 50 + i + 1,
        questionText: `Advanced History Essay ${i + 1}`,
        questionType: 'ESSAY',
        points: 12.5,
        modelAnswer: 'This is a detailed marking scheme for the advanced essay.'
    }))

    await prisma.paper.create({
        data: {
            title: 'History Final Paper (50 MCQ + 4 Essay)',
            subjectId: historySubject.id,
            term: 'Term 3',
            grade: 10,
            structure: JSON.stringify({ mcq: 50, essay: 4 }),
            totalMarks: 100,
            duration: 180,
            uploadedBy: teacher.id,
            isPublic: true,
            questions: {
                create: [...historyPaper2MCQs, ...historyPaper2Essays]
            }
        }
    })

    // Create Geography Notes
    const geographyTopic = topics[4]
    await prisma.note.create({
        data: {
            title: 'Understanding World Continents',
            content: '# World Continents\n\nEarth is divided into seven continents: Africa, Antarctica, Asia, Europe, North America, Oceania, and South America. Each continent has unique geographical features, climate zones, and cultural characteristics.\n\n## Major Continents\n- **Africa**: The largest tropical continent\n- **Asia**: The largest continent by area and population\n- **Europe**: Known for diverse geography and climate\n- **North America**: Features varied terrain from Arctic to tropical\n- **South America**: Rich in biodiversity and natural resources\n- **Antarctica**: The coldest continent\n- **Oceania**: Island nations in the Pacific Ocean',
            topicId: geographyTopic.id,
            uploadedBy: teacher.id,
            isPublic: true
        }
    })

    // Create Geography Quiz
    await prisma.quiz.create({
        data: {
            title: 'Geography Intro Quiz',
            subjectId: geographySubject.id,
            topicId: geographyTopic.id,
            quizType: 'TOPIC',
            totalMarks: 10,
            duration: 15,
            uploadedBy: teacher.id,
            isPublic: true,
            questions: {
                create: [
                    {
                        questionNumber: 1,
                        questionText: 'Which is the largest continent by area?',
                        questionType: 'MCQ',
                        points: 5,
                        correctAnswer: 'A',
                        options: JSON.stringify(['Asia', 'Africa', 'North America', 'Europe'])
                    },
                    {
                        questionNumber: 2,
                        questionText: 'Antarctica is the coldest continent on Earth.',
                        questionType: 'TRUE_FALSE',
                        points: 5,
                        correctAnswer: 'True'
                    }
                ]
            }
        }
    })

    // Create Geography Paper 1: 40 MCQs + 4 Essays
    const geographyPaper1MCQs = Array.from({ length: 40 }, (_, i) => ({
        questionNumber: i + 1,
        questionText: `Geography MCQ Question ${i + 1}`,
        questionType: 'MCQ',
        points: 1,
        correctAnswer: 'A',
        modelAnswer: JSON.stringify({ A: 'Option A', B: 'Option B', C: 'Option C', D: 'Option D' })
    }))

    const geographyPaper1Essays = Array.from({ length: 4 }, (_, i) => ({
        questionNumber: 40 + i + 1,
        questionText: `Geography Essay Question ${i + 1}`,
        questionType: 'ESSAY',
        points: 15,
        modelAnswer: 'This is a model answer for geography essay grading.'
    }))

    await prisma.paper.create({
        data: {
            title: 'Geography Mid-Term Paper (40 MCQ + 4 Essay)',
            subjectId: geographySubject.id,
            term: 'Term 1',
            grade: 10,
            structure: JSON.stringify({ mcq: 40, essay: 4 }),
            totalMarks: 100,
            duration: 120,
            uploadedBy: teacher.id,
            isPublic: true,
            questions: {
                create: [...geographyPaper1MCQs, ...geographyPaper1Essays]
            }
        }
    })

    // Create Geography Paper 2: 50 MCQs + 4 Essays
    const geographyPaper2MCQs = Array.from({ length: 50 }, (_, i) => ({
        questionNumber: i + 1,
        questionText: `Advanced Geography MCQ ${i + 1}`,
        questionType: 'MCQ',
        points: 1,
        correctAnswer: 'B',
        modelAnswer: JSON.stringify({ A: 'Option A', B: 'Option B', C: 'Option C', D: 'Option D' })
    }))

    const geographyPaper2Essays = Array.from({ length: 4 }, (_, i) => ({
        questionNumber: 50 + i + 1,
        questionText: `Advanced Geography Essay ${i + 1}`,
        questionType: 'ESSAY',
        points: 12.5,
        modelAnswer: 'This is a detailed marking scheme for the advanced geography essay.'
    }))

    await prisma.paper.create({
        data: {
            title: 'Geography Final Paper (50 MCQ + 4 Essay)',
            subjectId: geographySubject.id,
            term: 'Term 3',
            grade: 10,
            structure: JSON.stringify({ mcq: 50, essay: 4 }),
            totalMarks: 100,
            duration: 180,
            uploadedBy: teacher.id,
            isPublic: true,
            questions: {
                create: [...geographyPaper2MCQs, ...geographyPaper2Essays]
            }
        }
    })

    console.log('✅ Seeding completed!')
}

main()
    .then(async () => {
        await prisma.$disconnect()
    })
    .catch(async (e) => {
        console.error(e)
        await prisma.$disconnect()
        process.exit(1)
    })
