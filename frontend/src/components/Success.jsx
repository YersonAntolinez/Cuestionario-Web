function Success({ user, onLogout }) {
  return (
    <div className="min-h-screen bg-slate-950 relative overflow-hidden flex items-center justify-center">

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="absolute rounded-full animate-pulse"
            style={{
              width: `${150 + i * 80}px`, height: `${150 + i * 80}px`,
              background: `radial-gradient(circle, ${['#22c55e','#16a34a','#15803d','#22c55e','#4ade80'][i]}30, transparent)`,
              top: `${[10, 60, 30, 80, 50][i]}%`, left: `${[80, 10, 50, 70, 30][i]}%`,
              animationDelay: `${i * 0.8}s`, animationDuration: `${3 + i}s`,
              transform: 'translate(-50%, -50%)',
            }}
          />
        ))}
        <div className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: 'linear-gradient(#22c55e 1px, transparent 1px), linear-gradient(90deg, #22c55e 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <div className="relative z-10 text-center max-w-lg mx-auto px-6">
        <div className="relative inline-block mb-8">
          <div className="absolute -inset-3 bg-green-500/20 rounded-full blur-xl animate-pulse" />
          <div className="relative w-28 h-28 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-2xl shadow-green-500/30">
            <svg className="w-14 h-14 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
            </svg>
          </div>
        </div>

        <div className="inline-flex items-center gap-2 border border-green-500/30 bg-green-500/10 rounded-full px-4 py-2 mb-6">
          <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
          <span className="text-green-400 text-sm font-medium">Proceso completado</span>
        </div>

        <h1 className="text-4xl font-black text-white mb-4">
          ¡Encuesta realizada<br />con éxito!
        </h1>
        <p className="text-slate-400 text-lg mb-4">
          Gracias, <span className="text-white font-semibold capitalize">{user}</span>. Tus respuestas han sido registradas correctamente.
        </p>
        <p className="text-slate-500 text-sm mb-10">
          El administrador podrá revisar tu perfil en el panel de resultados.
        </p>

        <button
          onClick={onLogout}
          className="px-8 py-3 rounded-xl border border-slate-700 text-slate-400 hover:text-white hover:border-slate-500 transition-all duration-200"
        >
          Cerrar sesión
        </button>
      </div>
    </div>
  )
}

export default Success