import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-3xl">🎓</span>
            <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-pink-600">
              Evalora
            </span>
          </div>
          <div className="flex items-center space-x-6">
            <Link
              href="/login"
              className="text-gray-600 hover:text-purple-600 font-medium transition"
            >
              Log in
            </Link>
            <Link
              href="/register"
              className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-2.5 rounded-full font-semibold hover:shadow-lg transition"
            >
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="flex-grow">
        <div className="relative overflow-hidden pt-20 pb-32">
          {/* Background Blobs */}
          <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
          <div className="absolute top-0 -right-4 w-72 h-72 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
          <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
            <div className="text-center max-w-3xl mx-auto">
              <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-slate-900 mb-8">
                Master Your Learning <br />
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-pink-600">
                  One Step at a Time
                </span>
              </h1>
              <p className="text-xl text-gray-600 mb-10 leading-relaxed">
                Evalora is the intelligent LMS that adapts to your unique learning style.
                Track progress, ace quizzes, and climb the leaderboard.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
                <Link
                  href="/login"
                  className="w-full sm:w-auto gradient-bg text-white text-lg px-8 py-4 rounded-xl font-bold shadow-lg hover:shadow-2xl hover:-translate-y-1 transition duration-300"
                >
                  Start Learning Free
                </Link>
                <button className="w-full sm:w-auto bg-white text-gray-700 text-lg px-8 py-4 rounded-xl font-bold shadow-md hover:shadow-lg border border-gray-100 hover:-translate-y-1 transition duration-300">
                  View Demo
                </button>
              </div>
            </div>

            {/* Feature Cards / Preview */}
            <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8">
              <FeatureCard
                icon="📊"
                title="Smart Analytics"
                description="Visualize your growth with detailed performance charts and subject breakdowns."
              />
              <FeatureCard
                icon="📚"
                title="Interactive Quizzes"
                description="Test your knowledge with dynamic quizzes that adapt to your grade level."
              />
              <FeatureCard
                icon="🏆"
                title="Gamified Learning"
                description="Earn achievements, maintain streaks, and compete on the class leaderboard."
              />
            </div>
          </div>
        </div>
      </main>

      <footer className="bg-white border-t border-gray-100 py-12">
        <div className="max-w-7xl mx-auto px-4 text-center text-gray-500">
          <p>© 2026 Evalora LMS. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: string; title: string; description: string }) {
  return (
    <div className="bg-white/60 backdrop-blur-xl p-8 rounded-2xl shadow-lg border border-white/20 hover:shadow-xl transition duration-300 group">
      <div className="text-4xl mb-4 group-hover:scale-110 transition duration-300">{icon}</div>
      <h3 className="text-xl font-bold text-gray-800 mb-3">{title}</h3>
      <p className="text-gray-600 leading-relaxed">{description}</p>
    </div>
  );
}
