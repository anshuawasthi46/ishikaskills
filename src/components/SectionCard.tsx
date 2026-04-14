import { Link } from '@tanstack/react-router'

interface SectionCardProps {
  icon: string
  title: string
  subtitle?: string
  description: string
  to: string
  color?: string
}

export default function SectionCard({ icon, title, subtitle, description, to, color = 'blue' }: SectionCardProps) {
  const colorMap: Record<string, string> = {
    blue: 'bg-blue-50 border-blue-200 hover:border-blue-400',
    orange: 'bg-orange-50 border-orange-200 hover:border-orange-400',
    green: 'bg-green-50 border-green-200 hover:border-green-400',
    purple: 'bg-purple-50 border-purple-200 hover:border-purple-400',
    red: 'bg-red-50 border-red-200 hover:border-red-400',
    yellow: 'bg-yellow-50 border-yellow-200 hover:border-yellow-400',
  }

  const iconBg: Record<string, string> = {
    blue: 'bg-blue-600',
    orange: 'bg-orange-500',
    green: 'bg-green-600',
    purple: 'bg-purple-600',
    red: 'bg-red-600',
    yellow: 'bg-yellow-600',
  }

  return (
    <Link
      to={to}
      className={`block rounded-xl border-2 p-6 card-hover transition-all cursor-pointer no-underline ${colorMap[color] || colorMap.blue}`}
    >
      <div className={`w-12 h-12 ${iconBg[color] || iconBg.blue} rounded-xl flex items-center justify-center text-2xl mb-4`}>
        {icon}
      </div>
      <h3 className="font-bold text-gray-800 text-lg">{title}</h3>
      {subtitle && <p className="text-xs text-gray-500 mb-1">{subtitle}</p>}
      <p className="text-gray-600 text-sm mt-2 leading-relaxed">{description}</p>
      <div className="mt-4 flex items-center text-sm font-medium text-blue-700">
        Explore
        <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </div>
    </Link>
  )
}
