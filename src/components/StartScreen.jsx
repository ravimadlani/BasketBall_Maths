import Basketball from './Basketball'

export default function StartScreen({ onStart, backgroundImage }) {
  return (
    <div className="court-floor min-h-dvh flex flex-col items-center justify-center px-4 py-8 relative overflow-hidden">
      {/* Background image */}
      {backgroundImage && (
        <div
          className="absolute inset-0 bg-cover bg-center opacity-15"
          style={{ backgroundImage: `url(${backgroundImage})` }}
        />
      )}

      <div className="relative z-10 flex flex-col items-center gap-6 sm:gap-8 max-w-md w-full">
        {/* Logo / Title */}
        <div className="text-center animate-fade-up">
          <div className="mb-4">
            <Basketball animate="animate-bounce-ball" className="mx-auto" />
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-white leading-tight">
            Slam Dunk
            <span className="block text-basketball">Maths</span>
          </h1>
          <p className="text-white/60 mt-3 text-base sm:text-lg">
            Master your times tables!
          </p>
        </div>

        {/* Game info */}
        <div className="w-full bg-white/10 backdrop-blur-sm rounded-2xl p-4 sm:p-6 border border-white/10 animate-fade-up" style={{ animationDelay: '0.2s' }}>
          <div className="grid grid-cols-2 gap-3 text-center">
            <div className="bg-white/5 rounded-xl p-3">
              <p className="text-white/50 text-xs sm:text-sm">Time</p>
              <p className="text-white font-bold text-lg sm:text-xl">5:00</p>
            </div>
            <div className="bg-white/5 rounded-xl p-3">
              <p className="text-white/50 text-xs sm:text-sm">Tables</p>
              <p className="text-white font-bold text-lg sm:text-xl">2-12</p>
            </div>
            <div className="bg-white/5 rounded-xl p-3">
              <p className="text-white/50 text-xs sm:text-sm">Quick Bonus</p>
              <p className="text-gold font-bold text-lg sm:text-xl">+5</p>
            </div>
            <div className="bg-white/5 rounded-xl p-3">
              <p className="text-white/50 text-xs sm:text-sm">Streak Bonus</p>
              <p className="text-gold font-bold text-lg sm:text-xl">x2</p>
            </div>
          </div>
        </div>

        {/* Start button */}
        <button
          onClick={onStart}
          className="
            w-full py-4 sm:py-5 px-8 rounded-2xl
            bg-basketball text-white font-bold text-xl sm:text-2xl
            animate-pulse-glow active:scale-95
            transition-transform duration-150
            touch-manipulation
            animate-fade-up
          "
          style={{ animationDelay: '0.4s' }}
        >
          Play Ball!
        </button>
      </div>
    </div>
  )
}
