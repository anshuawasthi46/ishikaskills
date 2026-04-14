import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/syllabus')({
  component: SyllabusPage,
})

const trades = [
  {
    name: 'Electrician',
    hindiName: 'इलेक्ट्रीशियन',
    duration: '2 Years',
    units: ['Electrical Fundamentals', 'Wiring Techniques', 'Motor Control', 'Industrial Wiring', 'Safety Practices'],
    color: 'bg-yellow-50 border-yellow-300',
    icon: '⚡',
  },
  {
    name: 'Fitter',
    hindiName: 'फिटर',
    duration: '2 Years',
    units: ['Basic Fitting', 'Measurement Tools', 'Lathe Operations', 'Welding Basics', 'Assembly Work'],
    color: 'bg-blue-50 border-blue-300',
    icon: '🔩',
  },
  {
    name: 'Welder',
    hindiName: 'वेल्डर',
    duration: '1 Year',
    units: ['Arc Welding', 'Gas Welding', 'MIG/TIG Welding', 'Welding Inspection', 'Pipe Welding'],
    color: 'bg-orange-50 border-orange-300',
    icon: '🔥',
  },
  {
    name: 'COPA',
    hindiName: 'कोपा',
    duration: '1 Year',
    units: ['Computer Basics', 'MS Office', 'Internet & Email', 'Tally', 'DTP Basics'],
    color: 'bg-green-50 border-green-300',
    icon: '💻',
  },
  {
    name: 'Mechanic Motor Vehicle',
    hindiName: 'मैकेनिक मोटर व्हीकल',
    duration: '2 Years',
    units: ['Engine Overhaul', 'Fuel Systems', 'Transmission', 'Electrical Systems', 'Chassis'],
    color: 'bg-red-50 border-red-300',
    icon: '🚗',
  },
  {
    name: 'Plumber',
    hindiName: 'प्लम्बर',
    duration: '1 Year',
    units: ['Pipe Fitting', 'Sanitary Fittings', 'Water Supply', 'Drainage Systems', 'Maintenance'],
    color: 'bg-purple-50 border-purple-300',
    icon: '🔧',
  },
  {
    name: 'Turner',
    hindiName: 'टर्नर',
    duration: '2 Years',
    units: ['Lathe Operations', 'Turning', 'Threading', 'Boring & Drilling', 'CNC Basics'],
    color: 'bg-indigo-50 border-indigo-300',
    icon: '⚙️',
  },
  {
    name: 'Diesel Mechanic',
    hindiName: 'डीजल मैकेनिक',
    duration: '1 Year',
    units: ['Diesel Engines', 'Fuel Injection', 'Cooling System', 'Electrical System', 'Troubleshooting'],
    color: 'bg-gray-50 border-gray-300',
    icon: '🛠️',
  },
]

function SyllabusPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-blue-900 mb-3">Trade Syllabus</h1>
        <p className="text-xl text-gray-500">पाठ्यक्रम - NCVT/SCVT ITI Trades</p>
        <p className="text-gray-600 mt-2 max-w-2xl mx-auto">
          Complete syllabus for all major ITI trades as per NCVT guidelines. Click on any trade to view detailed topic breakdown.
        </p>
      </div>

      {/* Trades Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {trades.map((trade) => (
          <div key={trade.name} className={`rounded-xl border-2 p-6 card-hover ${trade.color}`}>
            <div className="flex items-start gap-4 mb-4">
              <div className="text-4xl">{trade.icon}</div>
              <div>
                <h2 className="text-xl font-bold text-gray-800">{trade.name}</h2>
                <p className="text-gray-500 text-sm">{trade.hindiName}</p>
                <span className="inline-block bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded-full mt-1">
                  Duration: {trade.duration}
                </span>
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Key Units</p>
              <ul className="space-y-1">
                {trade.units.map((unit) => (
                  <li key={unit} className="flex items-center gap-2 text-sm text-gray-700">
                    <span className="w-1.5 h-1.5 bg-blue-500 rounded-full flex-shrink-0"></span>
                    {unit}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-4 flex gap-2">
              <button className="flex-1 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors">
                View Full Syllabus
              </button>
              <button className="px-3 py-2 border border-blue-300 text-blue-600 text-sm rounded-lg hover:bg-blue-50 transition-colors">
                📥 PDF
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Info Banner */}
      <div className="mt-12 bg-blue-50 border border-blue-200 rounded-xl p-6 text-center">
        <p className="text-blue-800 font-medium">
          📌 All syllabi are based on NCVT (National Council for Vocational Training) guidelines.
          For SCVT specific syllabus, please check your state's ITI portal.
        </p>
      </div>
    </div>
  )
}
