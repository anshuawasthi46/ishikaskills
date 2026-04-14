import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/wcs')({
  component: WCSPage,
})

const topics = [
  {
    category: 'Mathematics',
    hindiCat: 'गणित',
    icon: '🔢',
    items: [
      { title: 'Fractions & Decimals', desc: 'Operations with fractions, decimal conversions, percentage' },
      { title: 'Ratio & Proportion', desc: 'Solving problems using ratio and proportion' },
      { title: 'Area & Volume', desc: 'Calculate area of shapes and volume of solids' },
      { title: 'Algebra Basics', desc: 'Simple equations, factorization, algebraic expressions' },
      { title: 'Trigonometry', desc: 'Sine, cosine, tangent ratios and applications' },
    ],
  },
  {
    category: 'Science',
    hindiCat: 'विज्ञान',
    icon: '⚗️',
    items: [
      { title: 'Matter & Its Properties', desc: 'States of matter, physical and chemical properties' },
      { title: 'Heat & Temperature', desc: 'Thermometry, heat transfer, thermal expansion' },
      { title: 'Electricity Basics', desc: 'Ohm\'s law, circuits, power and energy' },
      { title: 'Levers & Machines', desc: 'Types of levers, mechanical advantage, efficiency' },
      { title: 'Pressure & Fluids', desc: 'Pascal\'s law, atmospheric pressure, hydraulics' },
    ],
  },
  {
    category: 'Workshop Calculations',
    hindiCat: 'वर्कशॉप गणना',
    icon: '📐',
    items: [
      { title: 'Speed & Feed Calculations', desc: 'Calculate cutting speed, feed rate for lathe/drill' },
      { title: 'Gear Calculations', desc: 'Module, pitch, tooth calculations for gears' },
      { title: 'Thread Calculations', desc: 'Pitch, depth, thread angles for screw threads' },
      { title: 'Taper Calculations', desc: 'Self-holding and self-releasing tapers' },
      { title: 'Tolerance & Fits', desc: 'Limits, fits, tolerances in engineering components' },
    ],
  },
]

const practiceProblems = [
  {
    q: 'A wheel rotates at 300 RPM. If the circumference is 50 cm, what is the cutting speed in m/min?',
    hint: 'Cutting Speed = π × D × N / 1000',
    answer: '≈ 150 m/min (π × D in mm × RPM / 1000)',
  },
  {
    q: 'Calculate the area of a circle with diameter 14 cm.',
    hint: 'Area = π × r²',
    answer: '154 sq cm (π × 7² = 22/7 × 49)',
  },
  {
    q: 'A rod has a taper of 1:20. If the length is 100 mm, what is the difference in diameter?',
    hint: 'Taper = (D - d) / L',
    answer: '5 mm (1/20 × 100 = 5 mm)',
  },
]

function WCSPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-blue-900 mb-3">Workshop Calculation & Science</h1>
        <p className="text-xl text-gray-500">WCS - वर्कशॉप गणना और विज्ञान</p>
        <p className="text-gray-600 mt-2 max-w-2xl mx-auto">
          Master the mathematics and science concepts essential for ITI workshop trades.
        </p>
      </div>

      {/* Topics by Category */}
      <div className="space-y-10 mb-12">
        {topics.map((cat) => (
          <div key={cat.category}>
            <div className="flex items-center gap-3 mb-5">
              <span className="text-3xl">{cat.icon}</span>
              <div>
                <h2 className="text-2xl font-bold text-gray-800">{cat.category}</h2>
                <p className="text-gray-500 text-sm">{cat.hindiCat}</p>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {cat.items.map((item) => (
                <div key={item.title} className="bg-white rounded-xl border border-gray-200 p-4 hover:border-blue-400 hover:shadow-md transition-all cursor-pointer">
                  <h3 className="font-semibold text-gray-800 text-sm mb-2">{item.title}</h3>
                  <p className="text-gray-500 text-xs leading-relaxed">{item.desc}</p>
                  <div className="mt-3 text-xs text-blue-600 font-medium">Study →</div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Practice Problems */}
      <div>
        <h2 className="text-2xl font-bold text-gray-800 mb-6">
          Practice Problems
          <span className="text-base text-gray-500 font-normal ml-3">अभ्यास प्रश्न</span>
        </h2>
        <div className="space-y-4">
          {practiceProblems.map((p, i) => (
            <details key={i} className="bg-white rounded-xl border border-gray-200 p-5 group">
              <summary className="cursor-pointer list-none flex items-start gap-3">
                <span className="w-7 h-7 bg-blue-600 text-white text-sm font-bold rounded-full flex items-center justify-center flex-shrink-0">
                  {i + 1}
                </span>
                <div>
                  <p className="font-medium text-gray-800">{p.q}</p>
                  <p className="text-xs text-gray-400 mt-1">Hint: {p.hint}</p>
                </div>
                <span className="ml-auto text-blue-500 group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <div className="mt-4 ml-10 p-4 bg-green-50 border border-green-200 rounded-lg">
                <p className="text-sm font-semibold text-green-700">✅ Answer:</p>
                <p className="text-sm text-gray-700 mt-1">{p.answer}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </div>
  )
}
