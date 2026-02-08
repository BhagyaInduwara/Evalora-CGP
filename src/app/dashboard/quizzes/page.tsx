import QuizzesView from "@/components/views/QuizzesView";
import { getFilteredQuizzes } from "@/lib/content-access";

export default async function QuizzesPage() {
    const quizzes = await getFilteredQuizzes();
    return <QuizzesView quizzes={quizzes} />;
}
