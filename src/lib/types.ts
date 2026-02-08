export interface QuizEvent {
  subject: string;
  topic: string;
  date: string;
}

export interface StudentProfile {
  name: string;
  grade: number;
  subjects: string[];
  recentScores: number[];
  achievements: string[];
  upcomingQuizzes: QuizEvent[];
}

export interface TeacherProfile {
  name: string;
  subjects: string[];
  students: number;
  pendingReviews: number;
  classAverage: number;
}

export interface AppData {
  student: StudentProfile;
  teacher: TeacherProfile;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correct: number;
}

export interface LeaderboardEntry {
  rank: number;
  name: string;
  score: number;
  avatar: string;
}
