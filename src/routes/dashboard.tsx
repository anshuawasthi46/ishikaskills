import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/dashboard')({
  component: DashboardPage,
})

const progressData = [
  { subject: 'Electrician Theory', progress: 72, color: 'bg-blue-500' },
  { subject: 'WCS', progress: 58, color: 'bg-orange-500' },
  { subject: 'Employability Skills', progress: 85, color: 'bg-green-500' },
  { subject: 'Engineering Drawing', progress: 45, color: 'bg-purple-500' },
]

const recentTests = [
  { trade: 'Electrician', date: '2024-04-10', score: 38, total: 50, status: 'Passed' },
  { trade: 'WCS', date: '2024-04-07', score: 21, total: 30, status: 'Passed' },
  { trade: 'Employability', date: '2024-04-03', score: 18, total: 25, status: 'Passed' },
  { trade: 'Fitter', date: '2024-03-28', score: 22, total: 50, status: 'Failed' },
]

const quickLinks = [
  { to: '/mock-test', label: 'Take Mock Test', icon: '📝', color: 'bg-blue-600' },
  { to: '/question-bank', label: 'Question Bank', icon: '❓', color: 'bg-orange-500' },
  { to: '/syllabus', label: 'View Syllabus', icon: '📚', color: 'bg-green-600' },
  { to: '/practical', label: 'Practical Guides', icon: '🔧', color: 'bg-purple-600' },
]

function DashboardPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      {/* Header */}
      <div className="flex items-start justify-between mb-10 flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Student Dashboard</h1>
          <p className="text-gray-500">नमस्ते, Ramesh Kumar! 👋 Keep up the good work!</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-lg">RK</div>
          <div>
            <p className="font-semibold text-gray-800 text-sm">Ramesh Kumar</p>
            <p className="text-gray-500 text-xs">Electrician | 2nd Year</p>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Tests Taken', value: '12', icon: '📝', change: '+3 this week', color: 'bg-blue-50 text-blue-700 border-blue-200' },
          { label: 'Avg. Score', value: '74%', icon: '🎯', change: '+5% vs last month', color: 'bg-green-50 text-green-700 border-green-200' },
          { label: 'Questions Solved', value: '284', icon: '✅', change: '+47 this week', color: 'bg-orange-50 text-orange-700 border-orange-200' },
          { label: 'Study Streak', value: '7 days', icon: '🔥', change: 'Keep it up!', color: 'bg-purple-50 text-purple-700 border-purple-200' },
        ].map((stat) => (
          <div key={stat.label} className={`rounded-xl border-2 p-4 ${stat.color}`}>
            <div className="text-2xl mb-2">{stat.icon}</div>
            <div className="text-2xl font-bold">{stat.value}</div>
            <div className="text-sm font-medium mt-0.5">{stat.label}</div>
            <div className="text-xs opacity-70 mt-1">{stat.change}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-8">
          {/* Progress */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
            <h2 className="text-lg font-bold text-gray-800 mb-5">Study Progress</h2>
            <div className="space-y-4">
              {progressData.map((item) => (
                <div key={item.subject}>
                  <div className="flex justify-between items-center mb-1.5">
                    <span className="text-sm font-medium text-gray-700">{item.subject}</span>
                    <span className="text-sm font-bold text-gray-800">{item.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2.5">
                    <div
                      className={`h-2.5 rounded-full transition-all ${item.color}`}
                      style={{ width: `${item.progress}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Tests */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
              <h2 className="text-lg font-bold text-gray-800">Recent Tests</h2>
              <Link to="/mock-test" className="text-sm text-blue-600 hover:text-blue-800 font-medium">
                Take New Test →
              </Link>
            </div>
            <div className="divide-y divide-gray-100">
              {recentTests.map((test, i) => {
                const pct = Math.round((test.score / test.total) * 100)
                return (
                  <div key={i} className="px-6 py-4 flex items-center gap-4">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-700 text-sm font-bold flex-shrink-0">
                      {pct}%
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-gray-800 text-sm">{test.trade}</p>
                      <p className="text-xs text-gray-500">{test.date} · {test.score}/{test.total} correct</p>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                      test.status === 'Passed' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                    }`}>
                      {test.status}
                    </span>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Quick Links */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
            <h2 className="text-lg font-bold text-gray-800 mb-4">Quick Access</h2>
            <div className="grid grid-cols-2 gap-3">
              {quickLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`flex flex-col items-center gap-2 p-4 rounded-xl ${link.color} text-white text-center hover:opacity-90 transition-opacity`}
                >
                  <span className="text-2xl">{link.icon}</span>
                  <span className="text-xs font-medium">{link.label}</span>
                </Link>
              ))}
            </div>
          </div>

          {/* Upcoming */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
            <h2 className="text-lg font-bold text-gray-800 mb-4">Study Planner</h2>
            <div className="space-y-3">
              {[
                { task: 'Electrician Theory Chapter 5', due: 'Today', urgent: true },
                { task: 'WCS Practice Problems', due: 'Tomorrow', urgent: false },
                { task: 'Mock Test - Fitter', due: 'Apr 16', urgent: false },
                { task: 'Practical: Wiring Exercise', due: 'Apr 18', urgent: false },
              ].map((task) => (
                <div key={task.task} className="flex items-start gap-3">
                  <input type="checkbox" className="mt-0.5 rounded border-gray-300 flex-shrink-0" />
                  <div className="flex-1">
                    <p className="text-sm text-gray-800">{task.task}</p>
                    <p className={`text-xs ${task.urgent ? 'text-red-500 font-medium' : 'text-gray-400'}`}>{task.due}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Achievement */}
          <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl p-6 text-white">
            <div className="text-3xl mb-2">🏆</div>
            <h3 className="font-bold text-lg">Achievement Unlocked!</h3>
            <p className="text-orange-100 text-sm mt-1">You completed 7 consecutive days of study. Keep going!</p>
            <div className="mt-3 bg-white/20 rounded-full h-2">
              <div className="bg-white h-2 rounded-full" style={{ width: '70%' }} />
            </div>
            <p className="text-xs text-orange-100 mt-1">7/10 days for "Dedicated Learner" badge</p>
          </div>
        </div>
      </div>
    </div>
  )
}
