import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/employability-skills')({
  component: EmployabilityPage,
})

const topics = [
  {
    icon: '🗣️',
    title: 'Communication Skills',
    hindiTitle: 'संचार कौशल',
    description: 'Verbal and non-verbal communication, listening skills, workplace communication.',
    subtopics: ['Verbal Communication', 'Non-verbal Cues', 'Active Listening', 'Telephone Etiquette', 'Email Writing'],
    color: 'blue',
  },
  {
    icon: '👔',
    title: 'Interview Skills',
    hindiTitle: 'साक्षात्कार कौशल',
    description: 'How to prepare for job interviews, common questions, dress code, and follow-up.',
    subtopics: ['Resume Writing', 'Common HR Questions', 'Technical Interview Prep', 'Dress Code', 'Body Language'],
    color: 'orange',
  },
  {
    icon: '🧠',
    title: 'Life Skills',
    hindiTitle: 'जीवन कौशल',
    description: 'Problem-solving, critical thinking, decision making, and emotional intelligence.',
    subtopics: ['Problem Solving', 'Decision Making', 'Stress Management', 'Time Management', 'Goal Setting'],
    color: 'green',
  },
  {
    icon: '🤝',
    title: 'Teamwork',
    hindiTitle: 'टीम वर्क',
    description: 'Working effectively in teams, leadership, conflict resolution, and collaboration.',
    subtopics: ['Team Roles', 'Leadership Basics', 'Conflict Resolution', 'Collaboration', 'Peer Feedback'],
    color: 'purple',
  },
  {
    icon: '💰',
    title: 'Financial Literacy',
    hindiTitle: 'वित्तीय साक्षरता',
    description: 'Basic banking, saving money, budgeting, and understanding salary slips.',
    subtopics: ['Banking Basics', 'Savings & Investment', 'Salary Slip', 'Budgeting', 'Tax Basics'],
    color: 'yellow',
  },
  {
    icon: '💻',
    title: 'Digital Literacy',
    hindiTitle: 'डिजिटल साक्षरता',
    description: 'Using computers, internet, email, and digital tools for workplace productivity.',
    subtopics: ['Internet Safety', 'Email Etiquette', 'Online Job Portals', 'Mobile Banking', 'UPI Payments'],
    color: 'red',
  },
  {
    icon: '🌱',
    title: 'Entrepreneurship',
    hindiTitle: 'उद्यमिता',
    description: 'Basic entrepreneurship, self-employment opportunities, and starting small business.',
    subtopics: ['Business Ideas', 'Mudra Loan Scheme', 'GST Basics', 'Marketing Basics', 'Record Keeping'],
    color: 'blue',
  },
  {
    icon: '🏭',
    title: 'Safety & Health',
    hindiTitle: 'सुरक्षा और स्वास्थ्य',
    description: 'Workplace safety rules, PPE usage, first aid basics, and occupational health.',
    subtopics: ['PPE Usage', 'Fire Safety', 'First Aid', 'Ergonomics', 'Chemical Safety'],
    color: 'orange',
  },
]

const colorMap: Record<string, { bg: string; border: string; badge: string }> = {
  blue: { bg: 'bg-blue-50', border: 'border-blue-200', badge: 'bg-blue-100 text-blue-700' },
  orange: { bg: 'bg-orange-50', border: 'border-orange-200', badge: 'bg-orange-100 text-orange-700' },
  green: { bg: 'bg-green-50', border: 'border-green-200', badge: 'bg-green-100 text-green-700' },
  purple: { bg: 'bg-purple-50', border: 'border-purple-200', badge: 'bg-purple-100 text-purple-700' },
  yellow: { bg: 'bg-yellow-50', border: 'border-yellow-200', badge: 'bg-yellow-100 text-yellow-700' },
  red: { bg: 'bg-red-50', border: 'border-red-200', badge: 'bg-red-100 text-red-700' },
}

function EmployabilityPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-blue-900 mb-3">Employability Skills</h1>
        <p className="text-xl text-gray-500">रोजगार कौशल - Build Your Career Skills</p>
        <p className="text-gray-600 mt-2 max-w-2xl mx-auto">
          Essential soft skills and life skills to help ITI graduates succeed in the workplace and beyond.
        </p>
      </div>

      {/* Info Banner */}
      <div className="bg-blue-600 text-white rounded-2xl p-6 mb-10 text-center">
        <p className="text-lg font-semibold mb-1">
          🎯 Employability Skills are part of the ITI curriculum and carry marks in your final exam!
        </p>
        <p className="text-blue-100 text-sm">
          These skills are essential not just for jobs, but for life. Study them seriously.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {topics.map((topic) => {
          const colors = colorMap[topic.color] || colorMap.blue
          return (
            <div key={topic.title} className={`rounded-xl border-2 p-6 card-hover ${colors.bg} ${colors.border}`}>
              <div className="text-4xl mb-3">{topic.icon}</div>
              <h2 className="text-lg font-bold text-gray-800">{topic.title}</h2>
              <p className="text-gray-500 text-xs mb-2">{topic.hindiTitle}</p>
              <p className="text-gray-600 text-sm mb-4 leading-relaxed">{topic.description}</p>

              <div className="space-y-1.5">
                {topic.subtopics.map((sub) => (
                  <div key={sub} className="flex items-center gap-2 text-xs text-gray-700">
                    <span className="w-1.5 h-1.5 bg-gray-500 rounded-full flex-shrink-0"></span>
                    {sub}
                  </div>
                ))}
              </div>

              <button className={`mt-4 w-full py-2 text-sm font-medium rounded-lg transition-colors ${colors.badge} hover:opacity-80`}>
                Study Now →
              </button>
            </div>
          )
        })}
      </div>
    </div>
  )
}
