import { createFileRoute, Link } from '@tanstack/react-router'
import SectionCard from '@/components/SectionCard'

export const Route = createFileRoute('/')({
  component: HomePage,
})

const sections = [
  {
    icon: '📚',
    title: 'Syllabus',
    subtitle: 'पाठ्यक्रम',
    description: 'Trade-wise NCVT/SCVT syllabus for all ITI trades. Download PDFs and view topic-wise breakdown.',
    to: '/syllabus',
    color: 'blue',
  },
  {
    icon: '📝',
    title: 'Mock Tests',
    subtitle: 'मॉक टेस्ट',
    description: 'Practice with timed mock tests. Get instant results and performance analysis.',
    to: '/mock-test',
    color: 'orange',
  },
  {
    icon: '❓',
    title: 'Question Bank',
    subtitle: 'प्रश्न बैंक',
    description: 'Thousands of previous year questions sorted by trade, year, and subject.',
    to: '/question-bank',
    color: 'green',
  },
  {
    icon: '🔧',
    title: 'Practical Guides',
    subtitle: 'प्रैक्टिकल गाइड',
    description: 'Step-by-step practical guides with diagrams for all major ITI trades.',
    to: '/practical',
    color: 'purple',
  },
  {
    icon: '💼',
    title: 'Employability Skills',
    subtitle: 'रोजगार कौशल',
    description: 'Communication, interview prep, life skills, and more to boost your career.',
    to: '/employability-skills',
    color: 'yellow',
  },
  {
    icon: '📐',
    title: 'WCS',
    subtitle: 'Workshop Calculation & Science',
    description: 'Mathematics, physics and science topics specific to ITI workshop calculations.',
    to: '/wcs',
    color: 'red',
  },
  {
    icon: '✏️',
    title: 'Engineering Drawing',
    subtitle: 'इंजीनियरिंग ड्राइंग',
    description: 'Drawing fundamentals, projection types, and practice sheets for ITI students.',
    to: '/drawing',
    color: 'blue',
  },
  {
    icon: '📊',
    title: 'Dashboard',
    subtitle: 'मेरा डैशबोर्ड',
    description: 'Track your progress, view test history, and manage your study schedule.',
    to: '/dashboard',
    color: 'green',
  },
]

const stats = [
  { value: '50,000+', label: 'Students Enrolled', icon: '👨‍🎓' },
  { value: '500+', label: 'Mock Tests', icon: '📝' },
  { value: '20+', label: 'ITI Trades', icon: '🔧' },
  { value: '10,000+', label: 'Questions', icon: '❓' },
]

function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="hero-gradient text-white py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 rounded-full px-4 py-2 text-sm mb-6">
            <span className="w-2 h-2 bg-orange-400 rounded-full animate-pulse"></span>
            ITI Students ka Digital Learning Platform
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-4 leading-tight">
            Ishika Skills
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 mb-3 font-medium">
            आपकी सफलता हमारा लक्ष्य
          </p>
          <p className="text-lg text-blue-200 mb-8 max-w-2xl mx-auto">
            Complete ITI study material, mock tests, question banks, and practical guides — all in one place.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/signup"
              className="px-8 py-4 bg-orange-500 text-white rounded-xl font-bold text-lg hover:bg-orange-600 transition-all hover:scale-105 shadow-lg"
            >
              🚀 Get Started Free
            </Link>
            <Link
              to="/mock-test"
              className="px-8 py-4 bg-white/10 text-white border-2 border-white/30 rounded-xl font-bold text-lg hover:bg-white/20 transition-all"
            >
              📝 Try Mock Test
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-white border-b border-gray-200 py-6">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl mb-1">{stat.icon}</div>
                <div className="text-2xl font-bold text-blue-900">{stat.value}</div>
                <div className="text-sm text-gray-500">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Sections Grid */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-3">
            Everything You Need to Succeed
          </h2>
          <p className="text-gray-500 text-lg">
            सभी जरूरी अध्ययन सामग्री एक जगह पर
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {sections.map((section) => (
            <SectionCard key={section.to} {...section} />
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-orange-500 to-orange-600 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Start Your Journey?</h2>
          <p className="text-orange-100 text-lg mb-8">
            अभी जुड़ें और हजारों ITI छात्रों के साथ अपनी तैयारी शुरू करें।<br />
            Join now and start your preparation with thousands of ITI students.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/signup"
              className="px-8 py-4 bg-white text-orange-600 rounded-xl font-bold text-lg hover:bg-orange-50 transition-all shadow-lg"
            >
              Create Free Account
            </Link>
            <Link
              to="/login"
              className="px-8 py-4 bg-transparent text-white border-2 border-white rounded-xl font-bold text-lg hover:bg-white/10 transition-all"
            >
              Login
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
