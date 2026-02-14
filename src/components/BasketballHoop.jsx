export default function BasketballHoop({ animate }) {
  return (
    <div className="relative w-32 h-28 mx-auto sm:w-40 sm:h-32">
      {/* Backboard */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-16 sm:w-28 sm:h-18 bg-white/90 border-3 border-gray-700 rounded-sm" />

      {/* Backboard square */}
      <div className="absolute top-2 left-1/2 -translate-x-1/2 w-10 h-8 sm:w-12 sm:h-10 border-2 border-gray-600" />

      {/* Rim */}
      <div className={`absolute top-14 sm:top-16 left-1/2 -translate-x-1/2 w-16 sm:w-20 h-3 rounded-full border-3 border-hoop-red bg-hoop-red/20 ${animate ? 'animate-net-swing' : ''}`} />

      {/* Net */}
      <svg
        className={`absolute top-[4.2rem] sm:top-[4.8rem] left-1/2 -translate-x-1/2 w-14 sm:w-18 h-10 sm:h-12 ${animate ? 'animate-net-swing' : ''}`}
        viewBox="0 0 60 45"
        fill="none"
      >
        {/* Net lines */}
        <path d="M5 0 L10 15 L5 30 L10 45" stroke="white" strokeWidth="1" opacity="0.7" />
        <path d="M15 0 L18 15 L13 30 L18 45" stroke="white" strokeWidth="1" opacity="0.7" />
        <path d="M25 0 L26 15 L24 30 L26 45" stroke="white" strokeWidth="1" opacity="0.7" />
        <path d="M35 0 L34 15 L36 30 L34 45" stroke="white" strokeWidth="1" opacity="0.7" />
        <path d="M45 0 L42 15 L47 30 L42 45" stroke="white" strokeWidth="1" opacity="0.7" />
        <path d="M55 0 L50 15 L55 30 L50 45" stroke="white" strokeWidth="1" opacity="0.7" />
        {/* Cross lines */}
        <path d="M5 10 L55 10" stroke="white" strokeWidth="0.8" opacity="0.4" />
        <path d="M8 25 L52 25" stroke="white" strokeWidth="0.8" opacity="0.4" />
        <path d="M12 40 L48 40" stroke="white" strokeWidth="0.8" opacity="0.4" />
      </svg>
    </div>
  )
}
