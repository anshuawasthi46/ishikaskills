import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/practical')({
  component: PracticalPage,
})

const guides = [
  {
    id: 1,
    trade: 'Electrician',
    title: 'Domestic Wiring - Two-Way Switch',
    hindiTitle: 'घरेलू वायरिंग - दो-तरफा स्विच',
    difficulty: 'Intermediate',
    steps: [
      'Gather required tools: screwdrivers, wire stripper, pliers, tester',
      'Switch off main supply before starting work',
      'Identify the Line (L), Neutral (N), and Earth (E) wires',
      'Connect the line to the common terminal of first switch',
      'Connect switch wire between traveller terminals of both switches',
      'Connect neutral and line to the bulb holder',
      'Test with tester before switching on supply',
    ],
    materials: ['2-way switch × 2', 'PVC wire (1.5 sq mm)', 'Bulb holder', 'Wire connectors'],
    icon: '💡',
    color: 'bg-yellow-50 border-yellow-300',
  },
  {
    id: 2,
    trade: 'Fitter',
    title: 'Filing and Marking on Metal',
    hindiTitle: 'धातु पर फाइलिंग और मार्किंग',
    difficulty: 'Basic',
    steps: [
      'Clean the metal surface with a file or emery paper',
      'Apply chalk or marking blue/prussian blue on the surface',
      'Use a surface plate for a flat reference surface',
      'Scribe the required lines using a scriber and try square',
      'Punch center points with center punch and hammer',
      'File across the surface using flat file with correct grip',
      'Check flatness using straight edge and engineer square',
    ],
    materials: ['Flat file', 'Scriber', 'Try square', 'Marking blue', 'Center punch', 'Hammer'],
    icon: '🔨',
    color: 'bg-blue-50 border-blue-300',
  },
  {
    id: 3,
    trade: 'Welder',
    title: 'Arc Welding - Butt Joint',
    hindiTitle: 'आर्क वेल्डिंग - बट जॉइंट',
    difficulty: 'Intermediate',
    steps: [
      'Wear proper PPE: welding helmet, gloves, apron',
      'Clean the metal pieces to be joined using wire brush',
      'Set proper current based on electrode diameter (E6013)',
      'Tack weld the pieces at both ends to keep alignment',
      'Strike the arc and maintain 2-3 mm arc length',
      'Move electrode at steady pace with slight weaving',
      'Let the weld cool and chip slag with chipping hammer',
      'Inspect weld for defects: porosity, undercut, cracks',
    ],
    materials: ['E6013 electrodes', 'Welding machine', 'Chipping hammer', 'Wire brush', 'PPE kit'],
    icon: '🔥',
    color: 'bg-orange-50 border-orange-300',
  },
  {
    id: 4,
    trade: 'COPA',
    title: 'Creating a Database in MS Access',
    hindiTitle: 'MS Access में डेटाबेस बनाना',
    difficulty: 'Basic',
    steps: [
      'Open MS Access and click "Blank Database"',
      'Name the database and choose save location',
      'Create a new Table in Design View',
      'Add field names and set appropriate data types',
      'Set primary key on ID field',
      'Save the table and switch to Datasheet View',
      'Enter sample records and test the database',
    ],
    materials: ['Computer with MS Office', 'Notepad for planning', 'Sample data list'],
    icon: '💻',
    color: 'bg-green-50 border-green-300',
  },
  {
    id: 5,
    trade: 'Plumber',
    title: 'Installing a Ball Valve',
    hindiTitle: 'बॉल वाल्व लगाना',
    difficulty: 'Basic',
    steps: [
      'Turn off main water supply before starting',
      'Drain existing water from the pipe section',
      'Cut the pipe at the desired location using pipe cutter',
      'Clean the pipe ends with emery cloth',
      'Apply thread sealant (Teflon tape) on threads',
      'Thread the ball valve onto the pipe connections hand-tight',
      'Tighten with pipe wrench (do not over-tighten)',
      'Turn on supply and check for leaks',
    ],
    materials: ['Ball valve', 'Pipe cutter', 'Teflon tape', 'Pipe wrench', 'Emery cloth'],
    icon: '🚰',
    color: 'bg-purple-50 border-purple-300',
  },
  {
    id: 6,
    trade: 'Turner',
    title: 'Facing Operation on Lathe',
    hindiTitle: 'लेथ पर फेसिंग ऑपरेशन',
    difficulty: 'Intermediate',
    steps: [
      'Mount the workpiece securely in the 3-jaw chuck',
      'Select appropriate cutting tool and mount in tool post',
      'Set cutting speed for the material type',
      'Position the tool at the center height of the workpiece',
      'Start the lathe and engage cross-feed',
      'Take light cuts moving the tool from center to outside',
      'Check flatness of the faced surface with engineer scale',
      'Apply cutting fluid to prevent tool overheating',
    ],
    materials: ['Lathe machine', 'Facing tool', 'Chuck key', 'Cutting fluid', 'Micrometer'],
    icon: '⚙️',
    color: 'bg-indigo-50 border-indigo-300',
  },
]

const difficultyColor: Record<string, string> = {
  Basic: 'bg-green-100 text-green-700',
  Intermediate: 'bg-orange-100 text-orange-700',
  Advanced: 'bg-red-100 text-red-700',
}

function PracticalPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-blue-900 mb-3">Practical Guides</h1>
        <p className="text-xl text-gray-500">प्रैक्टिकल गाइड - Step-by-Step Instructions</p>
        <p className="text-gray-600 mt-2 max-w-2xl mx-auto">
          Detailed practical guides for all major ITI trades with step-by-step instructions, required materials, and safety tips.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {guides.map((guide) => (
          <div key={guide.id} className={`rounded-xl border-2 p-6 card-hover ${guide.color}`}>
            <div className="flex items-start gap-4 mb-4">
              <div className="text-4xl">{guide.icon}</div>
              <div className="flex-1">
                <div className="flex flex-wrap gap-2 mb-1">
                  <span className="bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded-full">{guide.trade}</span>
                  <span className={`text-xs px-2 py-1 rounded-full ${difficultyColor[guide.difficulty]}`}>
                    {guide.difficulty}
                  </span>
                </div>
                <h2 className="text-lg font-bold text-gray-800">{guide.title}</h2>
                <p className="text-gray-500 text-sm">{guide.hindiTitle}</p>
              </div>
            </div>

            {/* Steps */}
            <div className="mb-4">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Steps</p>
              <ol className="space-y-2">
                {guide.steps.map((step, i) => (
                  <li key={i} className="flex gap-3 text-sm text-gray-700">
                    <span className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white text-xs font-bold rounded-full flex items-center justify-center">
                      {i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Materials */}
            <div className="bg-white/70 rounded-lg p-3">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Required Materials</p>
              <div className="flex flex-wrap gap-2">
                {guide.materials.map((m) => (
                  <span key={m} className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-full">{m}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
