import { useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/mock-test')({
  component: MockTestPage,
})

const testCategories = [
  { id: 'electrician', name: 'Electrician', hindiName: 'इलेक्ट्रीशियन', icon: '⚡', questions: 50 },
  { id: 'fitter', name: 'Fitter', hindiName: 'फिटर', icon: '🔩', questions: 50 },
  { id: 'copa', name: 'COPA', hindiName: 'कोपा', icon: '💻', questions: 50 },
  { id: 'welder', name: 'Welder', hindiName: 'वेल्डर', icon: '🔥', questions: 50 },
  { id: 'wcs', name: 'WCS', hindiName: 'WCS', icon: '📐', questions: 30 },
  { id: 'employability', name: 'Employability', hindiName: 'एम्प्लॉयबिलिटी', icon: '💼', questions: 25 },
]

// Sample questions for demo
const sampleQuestions = [
  {
    id: 1,
    question: 'What is the unit of electrical resistance?',
    hindi: 'विद्युत प्रतिरोध की इकाई क्या है?',
    options: ['Volt', 'Ampere', 'Ohm', 'Watt'],
    correct: 2,
  },
  {
    id: 2,
    question: 'Ohm\'s law states that V = ?',
    hindi: 'ओम के नियम के अनुसार V = ?',
    options: ['I/R', 'I × R', 'R/I', 'I + R'],
    correct: 1,
  },
  {
    id: 3,
    question: 'Which tool is used to measure current?',
    hindi: 'धारा मापने के लिए कौन सा उपकरण उपयोग किया जाता है?',
    options: ['Voltmeter', 'Ohmmeter', 'Ammeter', 'Wattmeter'],
    correct: 2,
  },
  {
    id: 4,
    question: 'What does AC stand for?',
    hindi: 'AC का मतलब क्या है?',
    options: ['Active Current', 'Alternating Current', 'Applied Current', 'Ampere Current'],
    correct: 1,
  },
  {
    id: 5,
    question: 'The frequency of AC supply in India is:',
    hindi: 'भारत में AC आपूर्ति की आवृत्ति है:',
    options: ['50 Hz', '60 Hz', '100 Hz', '25 Hz'],
    correct: 0,
  },
]

type TestState = 'select' | 'testing' | 'results'

function MockTestPage() {
  const [state, setState] = useState<TestState>('select')
  const [selectedTrade, setSelectedTrade] = useState<string | null>(null)
  const [currentQ, setCurrentQ] = useState(0)
  const [answers, setAnswers] = useState<(number | null)[]>(Array(sampleQuestions.length).fill(null))
  const [timeLeft, setTimeLeft] = useState(300) // 5 minutes demo

  const startTest = (tradeId: string) => {
    setSelectedTrade(tradeId)
    setCurrentQ(0)
    setAnswers(Array(sampleQuestions.length).fill(null))
    setTimeLeft(300)
    setState('testing')
  }

  const selectAnswer = (optIndex: number) => {
    const newAnswers = [...answers]
    newAnswers[currentQ] = optIndex
    setAnswers(newAnswers)
  }

  const nextQuestion = () => {
    if (currentQ < sampleQuestions.length - 1) {
      setCurrentQ(currentQ + 1)
    } else {
      setState('results')
    }
  }

  const score = answers.filter((a, i) => a === sampleQuestions[i].correct).length

  const minutes = Math.floor(timeLeft / 60)
  const seconds = timeLeft % 60

  if (state === 'select') {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-blue-900 mb-3">Mock Tests</h1>
          <p className="text-xl text-gray-500">मॉक टेस्ट - Practice Makes Perfect</p>
          <p className="text-gray-600 mt-2">Select your trade to start a timed mock test</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testCategories.map((cat) => (
            <div
              key={cat.id}
              className="bg-white rounded-xl border-2 border-gray-200 hover:border-blue-400 p-6 card-hover cursor-pointer"
              onClick={() => startTest(cat.id)}
            >
              <div className="text-4xl mb-3">{cat.icon}</div>
              <h2 className="text-xl font-bold text-gray-800">{cat.name}</h2>
              <p className="text-gray-500 text-sm">{cat.hindiName}</p>
              <div className="mt-3 flex items-center gap-3 text-sm text-gray-600">
                <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded-full">
                  {cat.questions} Questions
                </span>
                <span className="bg-orange-100 text-orange-700 px-2 py-1 rounded-full">
                  Timed
                </span>
              </div>
              <button className="mt-4 w-full py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors">
                Start Test →
              </button>
            </div>
          ))}
        </div>
      </div>
    )
  }

  if (state === 'testing') {
    const question = sampleQuestions[currentQ]
    const progress = ((currentQ + 1) / sampleQuestions.length) * 100

    return (
      <div className="max-w-3xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <span className="text-gray-500 text-sm">
              Question {currentQ + 1} of {sampleQuestions.length}
            </span>
            <div className="w-48 bg-gray-200 h-2 rounded-full mt-1">
              <div
                className="bg-blue-600 h-2 rounded-full transition-all"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
          <div className={`flex items-center gap-2 px-4 py-2 rounded-lg font-mono font-bold text-lg ${timeLeft < 60 ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'}`}>
            ⏱ {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
          </div>
        </div>

        {/* Question Card */}
        <div className="bg-white rounded-xl border-2 border-gray-200 p-8 shadow-sm">
          <p className="text-xl font-semibold text-gray-800 mb-2">{question.question}</p>
          <p className="text-gray-500 text-sm mb-6">{question.hindi}</p>

          <div className="space-y-3">
            {question.options.map((opt, idx) => (
              <button
                key={idx}
                onClick={() => selectAnswer(idx)}
                className={`w-full text-left px-5 py-4 rounded-xl border-2 font-medium transition-all ${
                  answers[currentQ] === idx
                    ? 'border-blue-500 bg-blue-50 text-blue-800'
                    : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50 text-gray-700'
                }`}
              >
                <span className="mr-3 w-7 h-7 inline-flex items-center justify-center rounded-full bg-gray-200 text-sm font-bold">
                  {String.fromCharCode(65 + idx)}
                </span>
                {opt}
              </button>
            ))}
          </div>

          <div className="mt-8 flex justify-between">
            {currentQ > 0 && (
              <button
                onClick={() => setCurrentQ(currentQ - 1)}
                className="px-6 py-3 border border-gray-300 text-gray-600 rounded-lg hover:bg-gray-50 transition-colors"
              >
                ← Previous
              </button>
            )}
            <button
              onClick={nextQuestion}
              className="ml-auto px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
            >
              {currentQ < sampleQuestions.length - 1 ? 'Next →' : 'Submit Test ✓'}
            </button>
          </div>
        </div>

        <p className="text-center text-gray-400 text-sm mt-4">
          Answered: {answers.filter(a => a !== null).length} / {sampleQuestions.length}
        </p>
      </div>
    )
  }

  // Results
  const percentage = Math.round((score / sampleQuestions.length) * 100)
  const grade = percentage >= 80 ? 'Excellent' : percentage >= 60 ? 'Good' : percentage >= 40 ? 'Average' : 'Needs Improvement'
  const gradeColor = percentage >= 80 ? 'text-green-600' : percentage >= 60 ? 'text-blue-600' : percentage >= 40 ? 'text-orange-600' : 'text-red-600'

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <div className="bg-white rounded-2xl border-2 border-gray-200 p-10 shadow-sm text-center">
        <div className="text-6xl mb-4">{percentage >= 60 ? '🎉' : '📚'}</div>
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Test Completed!</h2>
        <p className="text-gray-500 mb-8">Here are your results</p>

        <div className="flex justify-center gap-8 mb-8">
          <div>
            <div className="text-5xl font-bold text-blue-900">{score}/{sampleQuestions.length}</div>
            <div className="text-gray-500 text-sm mt-1">Score</div>
          </div>
          <div className="border-l border-gray-200"></div>
          <div>
            <div className={`text-5xl font-bold ${gradeColor}`}>{percentage}%</div>
            <div className="text-gray-500 text-sm mt-1">Percentage</div>
          </div>
          <div className="border-l border-gray-200"></div>
          <div>
            <div className={`text-2xl font-bold mt-3 ${gradeColor}`}>{grade}</div>
            <div className="text-gray-500 text-sm mt-1">Grade</div>
          </div>
        </div>

        {/* Answer Review */}
        <div className="text-left space-y-3 mt-6">
          <h3 className="font-bold text-gray-700 text-lg">Answer Review:</h3>
          {sampleQuestions.map((q, i) => {
            const isCorrect = answers[i] === q.correct
            return (
              <div key={q.id} className={`p-4 rounded-lg border ${isCorrect ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
                <div className="flex items-start gap-2">
                  <span className="text-lg">{isCorrect ? '✅' : '❌'}</span>
                  <div>
                    <p className="text-sm font-medium text-gray-800">{q.question}</p>
                    <p className="text-xs text-gray-500 mt-0.5">Correct: {q.options[q.correct]}</p>
                    {!isCorrect && answers[i] !== null && (
                      <p className="text-xs text-red-500">Your answer: {q.options[answers[i]!]}</p>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        <button
          onClick={() => setState('select')}
          className="mt-8 px-8 py-4 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-colors"
        >
          Take Another Test
        </button>
      </div>
    </div>
  )
}
