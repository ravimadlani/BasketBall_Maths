export default function Basketball({ animate, className = '' }) {
  return (
    <div className={`inline-block ${animate || ''} ${className}`}>
      <svg viewBox="0 0 100 100" className="w-12 h-12 sm:w-16 sm:h-16 drop-shadow-lg">
        <defs>
          <radialGradient id="ballGrad" cx="40%" cy="35%" r="50%">
            <stop offset="0%" stopColor="#ff8c4a" />
            <stop offset="100%" stopColor="#e55a1b" />
          </radialGradient>
        </defs>
        <circle cx="50" cy="50" r="45" fill="url(#ballGrad)" stroke="#8B4513" strokeWidth="2" />
        <path d="M50 5 Q50 50 50 95" stroke="#8B4513" strokeWidth="2" fill="none" />
        <path d="M5 50 Q50 50 95 50" stroke="#8B4513" strokeWidth="2" fill="none" />
        <path d="M15 15 Q50 30 85 15" stroke="#8B4513" strokeWidth="1.5" fill="none" />
        <path d="M15 85 Q50 70 85 85" stroke="#8B4513" strokeWidth="1.5" fill="none" />
      </svg>
    </div>
  )
}
