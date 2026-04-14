import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/drawing')({
  component: DrawingPage,
})

const modules = [
  {
    icon: '📏',
    title: 'Drawing Instruments',
    hindiTitle: 'ड्राइंग उपकरण',
    topics: [
      'Drawing board and T-square',
      'Set squares (30-60° and 45°)',
      'Compass and divider',
      'Protractor and scale',
      'Drawing pencils (H, 2H, HB)',
      'French curves and templates',
    ],
    color: 'blue',
  },
  {
    icon: '🔤',
    title: 'Lines & Lettering',
    hindiTitle: 'रेखाएं और अक्षर',
    topics: [
      'Types of lines (visible, hidden, center)',
      'Line weights and conventions',
      'Vertical lettering style',
      'Gothic lettering',
      'BIS standards for drawing sheets',
      'Title block format',
    ],
    color: 'orange',
  },
  {
    icon: '⬡',
    title: 'Geometric Construction',
    hindiTitle: 'ज्यामितीय रचना',
    topics: [
      'Bisecting lines and angles',
      'Drawing perpendiculars',
      'Regular polygons (3 to 8 sides)',
      'Circles and arcs',
      'Ellipse construction',
      'Tangent lines',
    ],
    color: 'green',
  },
  {
    icon: '📐',
    title: 'Orthographic Projection',
    hindiTitle: 'ऑर्थोग्राफिक प्रोजेक्शन',
    topics: [
      'First angle projection (BIS)',
      'Third angle projection',
      'Front view, top view, side view',
      'Hidden lines and center lines',
      'Reading engineering drawings',
      'Projection exercises',
    ],
    color: 'purple',
  },
  {
    icon: '🎯',
    title: 'Isometric Drawing',
    hindiTitle: 'आइसोमेट्रिक ड्राइंग',
    topics: [
      'Isometric axes (30° angles)',
      'Drawing cubes and cuboids',
      'Cylinders in isometric',
      'Isometric scale',
      'Converting from orthographic',
      'Isometric exercises',
    ],
    color: 'red',
  },
  {
    icon: '🔩',
    title: 'Screw Threads & Fasteners',
    hindiTitle: 'पेंच धागे और फास्टनर',
    topics: [
      'External and internal threads',
      'Metric thread representation',
      'Bolts and nuts (conventional)',
      'Washers and locking devices',
      'Assembly drawing of fasteners',
      'Thread terminology',
    ],
    color: 'yellow',
  },
]

const worksheets = [
  { title: 'Orthographic Views - Exercise 1', difficulty: 'Basic', marks: 10 },
  { title: 'Isometric Drawing Practice', difficulty: 'Intermediate', marks: 15 },
  { title: 'Geometric Construction Set', difficulty: 'Basic', marks: 10 },
  { title: 'Screw Thread Representation', difficulty: 'Intermediate', marks: 15 },
  { title: 'Full Assembly Drawing', difficulty: 'Advanced', marks: 25 },
]

const colorBg: Record<string, string> = {
  blue: 'bg-blue-50 border-blue-200',
  orange: 'bg-orange-50 border-orange-200',
  green: 'bg-green-50 border-green-200',
  purple: 'bg-purple-50 border-purple-200',
  red: 'bg-red-50 border-red-200',
  yellow: 'bg-yellow-50 border-yellow-200',
}

const diffColor: Record<string, string> = {
  Basic: 'bg-green-100 text-green-700',
  Intermediate: 'bg-orange-100 text-orange-700',
  Advanced: 'bg-red-100 text-red-700',
}

function DrawingPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-blue-900 mb-3">Engineering Drawing</h1>
        <p className="text-xl text-gray-500">इंजीनियरिंग ड्राइंग - Technical Drawing Resources</p>
        <p className="text-gray-600 mt-2 max-w-2xl mx-auto">
          Master engineering drawing concepts as per BIS standards. Essential for all mechanical ITI trades.
        </p>
      </div>

      {/* BIS Standards Note */}
      <div className="bg-amber-50 border border-amber-300 rounded-xl p-4 mb-10 flex items-start gap-3">
        <span className="text-2xl">📌</span>
        <div>
          <p className="font-semibold text-amber-800">Important: BIS Standards</p>
          <p className="text-sm text-amber-700">
            All drawings in Indian ITI follow Bureau of Indian Standards (BIS) SP:46 guidelines.
            First angle projection method is used in India.
          </p>
        </div>
      </div>

      {/* Module Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {modules.map((mod) => (
          <div key={mod.title} className={`rounded-xl border-2 p-6 card-hover ${colorBg[mod.color]}`}>
            <div className="text-3xl mb-3">{mod.icon}</div>
            <h2 className="text-lg font-bold text-gray-800">{mod.title}</h2>
            <p className="text-gray-500 text-sm mb-4">{mod.hindiTitle}</p>
            <ul className="space-y-2">
              {mod.topics.map((topic) => (
                <li key={topic} className="flex items-center gap-2 text-sm text-gray-700">
                  <span className="w-1.5 h-1.5 bg-blue-500 rounded-full flex-shrink-0"></span>
                  {topic}
                </li>
              ))}
            </ul>
            <button className="mt-4 w-full py-2.5 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors">
              View Module
            </button>
          </div>
        ))}
      </div>

      {/* Practice Worksheets */}
      <div>
        <h2 className="text-2xl font-bold text-gray-800 mb-6">
          Practice Worksheets
          <span className="text-base text-gray-500 font-normal ml-3">अभ्यास वर्कशीट</span>
        </h2>
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Worksheet</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Difficulty</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Marks</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {worksheets.map((ws) => (
                <tr key={ws.title} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 font-medium text-gray-800 text-sm">{ws.title}</td>
                  <td className="px-6 py-4">
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${diffColor[ws.difficulty]}`}>
                      {ws.difficulty}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{ws.marks} marks</td>
                  <td className="px-6 py-4">
                    <button className="text-sm text-blue-600 font-medium hover:text-blue-800 transition-colors">
                      Download PDF →
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
