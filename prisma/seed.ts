import { PrismaClient } from '@prisma/client'
import { userData } from '../src/lib/data'

const prisma = new PrismaClient({
  datasources: {
    db: {
      url: "file:./dev.db",
    },
  },
})

async function main() {
  console.log('Seeding database...')

  // Create Student
  const student = await prisma.user.upsert({
    where: { email: 'student@evalora.com' },
    update: {},
    create: {
      email: 'student@evalora.com',
      name: userData.student.name,
      password: 'password', // Plain text for demo
      role: 'STUDENT',
      profile: {
        create: {
          subjects: JSON.stringify(userData.student.subjects),
          metaData: JSON.stringify({
            recentScores: userData.student.recentScores,
            achievements: userData.student.achievements,
            upcomingQuizzes: userData.student.upcomingQuizzes
          })
        }
      }
    },
  })

  // Create Teacher
  const teacher = await prisma.user.upsert({
    where: { email: 'teacher@evalora.com' },
    update: {},
    create: {
      email: 'teacher@evalora.com',
      name: userData.teacher.name,
      password: 'password', // Plain text for demo
      role: 'TEACHER',
      profile: {
        create: {
          subjects: JSON.stringify(userData.teacher.subjects),
          metaData: JSON.stringify({
            students: userData.teacher.students,
            pendingReviews: userData.teacher.pendingReviews,
            classAverage: userData.teacher.classAverage
          })
        }
      }
    },
  })

  console.log({ student, teacher })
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
