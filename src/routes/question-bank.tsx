import { useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/question-bank')({
  component: QuestionBankPage,
})

const questions = [
  { id: 1, trade: 'Electrician', subject: 'Theory', year: '2023', q: 'What is the standard voltage for single-phase supply in India?', options: ['110V', '220V', '240V', '440V'], answer: 1 },
  { id: 2, trade: 'Electrician', subject: 'Theory', year: '2023', q: 'Which instrument is used to measure insulation resistance?', options: ['Megger', 'Multimeter', 'Voltmeter', 'Clamp meter'], answer: 0 },
  { id: 3, trade: 'Fitter', subject: 'Theory', year: '2022', q: 'What is the purpose of a vernier caliper?', options: ['To cut metal', 'To measure small lengths accurately', 'To drill holes', 'To grind surfaces'], answer: 1 },
  { id: 4, trade: 'Fitter', subject: 'Workshop', year: '2022', q: 'The least count of a vernier caliper is:', options: ['0.1 mm', '0.02 mm', '0.5 mm', '1 mm'], answer: 1 },
  { id: 5, trade: 'COPA', subject: 'Computer', year: '2023', q: 'What does CPU stand for?', options: ['Central Process Unit', 'Central Processing Unit', 'Computer Process Unit', 'Core Processing Unit'], answer: 1 },
  { id: 6, trade: 'COPA', subject: 'Computer', year: '2023', q: 'Which key combination is used to copy in Windows?', options: ['Ctrl+X', 'Ctrl+V', 'Ctrl+C', 'Ctrl+Z'], answer: 2 },
  { id: 7, trade: 'Welder', subject: 'Theory', year: '2022', q: 'What type of gas is used in MIG welding?', options: ['Oxygen', 'Acetylene', 'Argon/CO2', 'Nitrogen'], answer: 2 },
  { id: 8, trade: 'WCS', subject: 'Mathematics', year: '2023', q: 'If a circle has radius 7 cm, what is its area?', options: ['154 sq cm', '44 sq cm', '22 sq cm', '49 sq cm'], answer: 0 },
]

const trades = ['All', 'Electrician', 'Fitter', 'COPA', 'Welder', 'WCS']
const years = ['All', '2023', '2022', '2021', '2020']

function QuestionBankPage() {
  const [selectedTrade, setSelectedTrade] = useState('All')
  const [selectedYear, setSelectedYear] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [revealedAnswers, setRevealedAnswers] = useState<Set<number>>(new Set())

  const filtered = questions.filter((q) => {
    const matchTrade = selectedTrade === 'All' || q.trade === selectedTrade
    const matchYear = selectedYear === 'All' || q.year === selectedYear
    const matchSearch = q.q.toLowerCase().includes(searchQuery.toLowerCase())
    return matchTrade && matchYear && matchSearch
  })

  const toggleAnswer = (id: number) => {
    setRevealedAnswers((prev) => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-blue-900 mb-3">Question Bank</h1>
        <p className="text-xl text-gray-500">प्रश्न बैंक - Previous Year Questions</p>
        <p className="text-gray-600 mt-2">Filter by trade, year, and subject to practice targeted questions</p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 mb-8 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Search */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Search</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
              <input
                type="text"
                placeholder="Search questions..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Trade filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Trade</label>
            <select
              value={selectedTrade}
              onChange={(e) => setSelectedTrade(e.target.value)}
              className="w-full py-2.5 px-3 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {trades.map((t) => <option key={t}>{t}</option>)}
            </select>
          </div>

          {/* Year filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Year</label>
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="w-full py-2.5 px-3 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {years.map((y) => <option key={y}>{y}</option>)}
            </select>
          </div>
        </div>
      </div>

      {/* Results count */}
      <p className="text-gray-500 text-sm mb-4">
        Showing {filtered.length} of {questions.length} questions
      </p>

      {/* Questions */}
      <div className="space-y-4">
        {filtered.length === 0 ? (
          <div className="text-center py-12 text-gray-400">
            <div className="text-5xl mb-3">🔍</div>
            <p>No questions found. Try adjusting the filters.</p>
          </div>
        ) : (
          filtered.map((q, idx) => (
            <div key={q.id} className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
              <div className="flex items-start gap-4">
                <span className="text-blue-700 font-bold text-lg w-8 flex-shrink-0">{idx + 1}.</span>
                <div className="flex-1">
                  <div className="flex flex-wrap gap-2 mb-3">
                    <span className="bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded-full">{q.trade}</span>
                    <span className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full">{q.subject}</span>
                    <span className="bg-orange-100 text-orange-700 text-xs px-2 py-1 rounded-full">{q.year}</span>
                  </div>
                  <p className="text-gray-800 font-medium mb-3">{q.q}</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-4">
                    {q.options.map((opt, i) => (
                      <div
                        key={i}
                        className={`px-3 py-2 rounded-lg text-sm border ${
                          revealedAnswers.has(q.id) && i === q.answer
                            ? 'bg-green-50 border-green-400 text-green-800 font-semibold'
                            : 'bg-gray-50 border-gray-200 text-gray-700'
                        }`}
                      >
                        <span className="font-semibold mr-2">{String.fromCharCode(65 + i)}.</span>
                        {opt}
                        {revealedAnswers.has(q.id) && i === q.answer && ' ✓'}
                      </div>
                    ))}
                  </div>
                  <button
                    onClick={() => toggleAnswer(q.id)}
                    className="text-sm text-blue-600 font-medium hover:text-blue-800 transition-colors"
                  >
                    {revealedAnswers.has(q.id) ? '🙈 Hide Answer' : '👁 Show Answer'}
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
