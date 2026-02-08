import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
    console.log('=== PAPERS ===')
    const papers = await prisma.paper.findMany({ include: { subject: true } })
    papers.forEach(p => {
        console.log(`${p.subject.name} (Grade ${p.subject.grade}): ${p.title}`)
    })
    console.log(`Total Papers: ${papers.length}\n`)

    console.log('=== NOTES ===')
    const notes = await prisma.note.findMany({ include: { topic: { include: { subject: true } } } })
    notes.forEach(n => {
        console.log(`${n.topic.subject.name}: ${n.title}`)
    })
    console.log(`Total Notes: ${notes.length}\n`)

    console.log('=== QUIZZES ===')
    const quizzes = await prisma.quiz.findMany({ include: { subject: true } })
    quizzes.forEach(q => {
        console.log(`${q.subject.name}: ${q.title}`)
    })
    console.log(`Total Quizzes: ${quizzes.length}\n`)

    console.log('=== SUBJECTS ===')
    const subjects = await prisma.subject.findMany()
    console.log(subjects.map(s => `${s.name} (Grade ${s.grade})`).join('\n'))
    console.log(`Total Subjects: ${subjects.length}`)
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
