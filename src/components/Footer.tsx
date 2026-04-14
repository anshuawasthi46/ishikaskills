import { Link } from '@tanstack/react-router'

export default function Footer() {
  return (
    <footer className="bg-blue-900 text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-orange-500 rounded-lg flex items-center justify-center font-bold text-lg">IS</div>
              <span className="font-bold text-lg">Ishika Skills</span>
            </div>
            <p className="text-blue-200 text-sm leading-relaxed">
              ITI छात्रों के लिए एक व्यापक शैक्षणिक पोर्टल।<br />
              A comprehensive educational portal for ITI students.
            </p>
          </div>

          {/* Study Material */}
          <div>
            <h3 className="font-semibold text-orange-300 mb-3">Study Material</h3>
            <ul className="space-y-2 text-sm text-blue-200">
              <li><Link to="/syllabus" className="hover:text-white transition-colors">Trade Syllabus</Link></li>
              <li><Link to="/question-bank" className="hover:text-white transition-colors">Question Bank</Link></li>
              <li><Link to="/practical" className="hover:text-white transition-colors">Practical Guides</Link></li>
              <li><Link to="/drawing" className="hover:text-white transition-colors">Engineering Drawing</Link></li>
            </ul>
          </div>

          {/* Practice */}
          <div>
            <h3 className="font-semibold text-orange-300 mb-3">Practice</h3>
            <ul className="space-y-2 text-sm text-blue-200">
              <li><Link to="/mock-test" className="hover:text-white transition-colors">Mock Tests</Link></li>
              <li><Link to="/wcs" className="hover:text-white transition-colors">WCS Problems</Link></li>
              <li><Link to="/employability-skills" className="hover:text-white transition-colors">Employability Skills</Link></li>
            </ul>
          </div>

          {/* Account */}
          <div>
            <h3 className="font-semibold text-orange-300 mb-3">Account</h3>
            <ul className="space-y-2 text-sm text-blue-200">
              <li><Link to="/login" className="hover:text-white transition-colors">Login</Link></li>
              <li><Link to="/signup" className="hover:text-white transition-colors">Register</Link></li>
              <li><Link to="/dashboard" className="hover:text-white transition-colors">Dashboard</Link></li>
            </ul>
            <div className="mt-4 flex gap-3">
              <span className="text-blue-300 cursor-pointer hover:text-white transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </span>
              <span className="text-blue-300 cursor-pointer hover:text-white transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                </svg>
              </span>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-blue-800 text-center text-sm text-blue-300">
          <p>© 2024 Ishika Skills. All rights reserved. | ITI Students Educational Portal</p>
          <p className="mt-1">📞 Contact: info@ishikaskills.com | 🌐 Designed for ITI Students across India</p>
        </div>
      </div>
    </footer>
  )
}
