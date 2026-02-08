import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

async function main() {
    console.log('Starting seed...')

    // 1. Get a teacher to be the uploader
    const teacher = await prisma.user.findFirst({
        where: { role: 'TEACHER' }
    })

    if (!teacher) {
        console.error('No teacher found to assign as uploader')
        return
    }

    // 2. Create History Subject
    const history = await prisma.subject.upsert({
        where: { name_grade: { name: 'History', grade: 10 } },
        update: {},
        create: {
            name: 'History',
            grade: 10,
            description: 'World and Regional History'
        }
    })

    // 3. Create Topic
    const topic = await prisma.topic.create({
        data: {
            subjectId: history.id,
            name: 'Ancient Civilizations',
            description: 'Study of early human societies',
            order: 1
        }
    })

    // 4. Create Random Note
    await prisma.note.create({
        data: {
            title: 'The Rise of the Egyptian Empire',
            content: '# Ancient Egypt\n\nThe civilization of ancient Egypt flourished for thousands of years along the Nile River in Northeast Africa. It is known for its monumental architecture, such as the Great Pyramids and the Sphinx, as well as its advanced system of writing known as hieroglyphics.\n\n## Key Periods\n- Early Dynastic Period\n- Old Kingdom\n- Middle Kingdom\n- New Kingdom',
            topicId: topic.id,
            uploadedBy: teacher.id,
            isPublic: true
        }
    })

    // 5. Create Random Quiz
    await prisma.quiz.create({
        data: {
            title: 'History Intro Quiz',
            subjectId: history.id,
            topicId: topic.id,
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

    // 6. Create Paper 1: 40 MCQs + 4 Essays
    const paper1MCQs = Array.from({ length: 40 }, (_, i) => ({
        questionNumber: i + 1,
        questionText: `History MCQ Question ${i + 1}`,
        questionType: 'MCQ',
        points: 1,
        correctAnswer: 'A',
        modelAnswer: JSON.stringify({ A: 'Option A', B: 'Option B', C: 'Option C', D: 'Option D' })
    }))

    const paper1Essays = Array.from({ length: 4 }, (_, i) => ({
        questionNumber: 40 + i + 1,
        questionText: `History Essay Question ${i + 1}`,
        questionType: 'ESSAY',
        points: 15,
        modelAnswer: 'This is a model answer for essay grading.'
    }))

    await prisma.paper.create({
        data: {
            title: 'History Mid-Term Paper (40 MCQ + 4 Essay)',
            subjectId: history.id,
            term: 'Term 1',
            grade: 10,
            structure: JSON.stringify({ mcq: 40, essay: 4 }),
            totalMarks: 100, // 40*1 + 4*15
            duration: 120,
            uploadedBy: teacher.id,
            isPublic: true,
            questions: {
                create: [...paper1MCQs, ...paper1Essays]
            }
        }
    })

    // 7. Create Paper 2: 50 MCQs + 4 Essays
    const paper2MCQs = Array.from({ length: 50 }, (_, i) => ({
        questionNumber: i + 1,
        questionText: `Advanced History MCQ ${i + 1}`,
        questionType: 'MCQ',
        points: 1,
        correctAnswer: 'B',
        modelAnswer: JSON.stringify({ A: 'Option A', B: 'Option B', C: 'Option C', D: 'Option D' })
    }))

    const paper2Essays = Array.from({ length: 4 }, (_, i) => ({
        questionNumber: 50 + i + 1,
        questionText: `Advanced History Essay ${i + 1}`,
        questionType: 'ESSAY',
        points: 12.5,
        modelAnswer: 'This is a detailed marking scheme for the advanced essay.'
    }))

    await prisma.paper.create({
        data: {
            title: 'History Final Paper (50 MCQ + 4 Essay)',
            subjectId: history.id,
            term: 'Term 3',
            grade: 10,
            structure: JSON.stringify({ mcq: 50, essay: 4 }),
            totalMarks: 100, // 50*1 + 4*12.5
            duration: 180,
            uploadedBy: teacher.id,
            isPublic: true,
            questions: {
                create: [...paper2MCQs, ...paper2Essays]
            }
        }
    })

    // 8. Create Geography Subject
    const geography = await prisma.subject.upsert({
        where: { name_grade: { name: 'Geography', grade: 10 } },
        update: {},
        create: {
            name: 'Geography',
            grade: 10,
            description: 'Physical and Human Geography'
        }
    })

    // 9. Create Geography Topic
    const geoTopic = await prisma.topic.create({
        data: {
            subjectId: geography.id,
            name: 'World Continents and Climate Zones',
            description: 'Study of continents, countries, and climate patterns',
            order: 1
        }
    })

    // 10. Create Geography Note
    await prisma.note.create({
        data: {
            title: 'Understanding World Continents',
            content: '# World Continents\n\nEarth is divided into seven continents: Africa, Antarctica, Asia, Europe, North America, Oceania, and South America. Each continent has unique geographical features, climate zones, and cultural characteristics.\n\n## Major Continents\n- **Africa**: The largest tropical continent\n- **Asia**: The largest continent by area and population\n- **Europe**: Known for diverse geography and climate\n- **North America**: Features varied terrain from Arctic to tropical\n- **South America**: Rich in biodiversity and natural resources\n- **Antarctica**: The coldest continent\n- **Oceania**: Island nations in the Pacific Ocean',
            topicId: geoTopic.id,
            uploadedBy: teacher.id,
            isPublic: true
        }
    })

    // 11. Create Geography Quiz
    await prisma.quiz.create({
        data: {
            title: 'Geography Intro Quiz',
            subjectId: geography.id,
            topicId: geoTopic.id,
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

    // 12. Create Geography Paper 1: 40 MCQs + 4 Essays
    const geoPaper1MCQs = Array.from({ length: 40 }, (_, i) => ({
        questionNumber: i + 1,
        questionText: `Geography MCQ Question ${i + 1}`,
        questionType: 'MCQ',
        points: 1,
        correctAnswer: 'A',
        modelAnswer: JSON.stringify({ A: 'Option A', B: 'Option B', C: 'Option C', D: 'Option D' })
    }))

    const geoPaper1Essays = Array.from({ length: 4 }, (_, i) => ({
        questionNumber: 40 + i + 1,
        questionText: `Geography Essay Question ${i + 1}`,
        questionType: 'ESSAY',
        points: 15,
        modelAnswer: 'This is a model answer for geography essay grading.'
    }))

    await prisma.paper.create({
        data: {
            title: 'Geography Mid-Term Paper (40 MCQ + 4 Essay)',
            subjectId: geography.id,
            term: 'Term 1',
            grade: 10,
            structure: JSON.stringify({ mcq: 40, essay: 4 }),
            totalMarks: 100, // 40*1 + 4*15
            duration: 120,
            uploadedBy: teacher.id,
            isPublic: true,
            questions: {
                create: [...geoPaper1MCQs, ...geoPaper1Essays]
            }
        }
    })

    // 13. Create Geography Paper 2: 50 MCQs + 4 Essays
    const geoPaper2MCQs = Array.from({ length: 50 }, (_, i) => ({
        questionNumber: i + 1,
        questionText: `Advanced Geography MCQ ${i + 1}`,
        questionType: 'MCQ',
        points: 1,
        correctAnswer: 'B',
        modelAnswer: JSON.stringify({ A: 'Option A', B: 'Option B', C: 'Option C', D: 'Option D' })
    }))

    const geoPaper2Essays = Array.from({ length: 4 }, (_, i) => ({
        questionNumber: 50 + i + 1,
        questionText: `Advanced Geography Essay ${i + 1}`,
        questionType: 'ESSAY',
        points: 12.5,
        modelAnswer: 'This is a detailed marking scheme for the advanced geography essay.'
    }))

    await prisma.paper.create({
        data: {
            title: 'Geography Final Paper (50 MCQ + 4 Essay)',
            subjectId: geography.id,
            term: 'Term 3',
            grade: 10,
            structure: JSON.stringify({ mcq: 50, essay: 4 }),
            totalMarks: 100, // 50*1 + 4*12.5
            duration: 180,
            uploadedBy: teacher.id,
            isPublic: true,
            questions: {
                create: [...geoPaper2MCQs, ...geoPaper2Essays]
            }
        }
    })

    console.log('Seed completed successfully!')
}

main()
    .catch((e) => {
        console.error(e)
        process.exit(1)
    })
    .finally(async () => {
        await prisma.$disconnect()
    })
