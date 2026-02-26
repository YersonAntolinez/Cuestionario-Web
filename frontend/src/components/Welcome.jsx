function Welcome({ user, onStart }) {
  const perfiles = [
    {
      nombre: 'Ideador',
      icon: '💡',
      descripcion: 'Genera posibilidades y piensa creativamente. Conecta conceptos de forma innovadora.',
      color: 'from-purple-500 to-violet-500',
      border: 'border-purple-500/30',
      bg: 'bg-purple-500/10',
    },
    {
      nombre: 'Clarificador',
      icon: '🔍',
      descripcion: 'Convierte el caos en claridad. Analiza, estructura y da coherencia a los problemas.',
      color: 'from-cyan-500 to-blue-500',
      border: 'border-cyan-500/30',
      bg: 'bg-cyan-500/10',
    },
    {
      nombre: 'Desarrollador',
      icon: '🧑‍💻',
      descripcion: 'Construye soluciones técnicas. Puente entre el diseño y el producto funcional.',
      color: 'from-green-500 to-emerald-500',
      border: 'border-green-500/30',
      bg: 'bg-green-500/10',
    },
    {
      nombre: 'Implementador',
      icon: '🔧',
      descripcion: 'Convierte planes en resultados tangibles. Ejecutor disciplinado y metódico.',
      color: 'from-orange-500 to-amber-500',
      border: 'border-orange-500/30',
      bg: 'bg-orange-500/10',
    },
  ]

  const pasos = [
    { numero: '01', titulo: 'Lee cada pregunta', descripcion: 'Tómate el tiempo necesario para entender cada enunciado.' },
    { numero: '02', titulo: 'Puntúa del 1 al 10', descripcion: '1 significa que no se parece a ti, 10 que se parece mucho.' },
    { numero: '03', titulo: 'Responde con sinceridad', descripcion: 'No hay respuestas correctas o incorrectas, sé honesto.' },
    { numero: '04', titulo: 'Descubre tu perfil', descripcion: 'El sistema calculará tu rol predominante automáticamente.' },
  ]

  return (
    <div className="min-h-screen bg-slate-950 relative overflow-hidden">

      {/* Fondo animado igual al login */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full opacity-10 animate-pulse"
            style={{
              width: `${150 + i * 100}px`,
              height: `${150 + i * 100}px`,
              background: `radial-gradient(circle, ${
                ['#3b82f6','#8b5cf6','#06b6d4','#6366f1','#0ea5e9','#7c3aed'][i]
              }, transparent)`,
              top: `${[5, 50, 80, 20, 65, 35][i]}%`,
              left: `${[80, 10, 60, 40, 85, 25][i]}%`,
              animationDelay: `${i * 0.8}s`,
              animationDuration: `${3 + i}s`,
              transform: 'translate(-50%, -50%)',
            }}
          />
        ))}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: 'linear-gradient(#3b82f6 1px, transparent 1px), linear-gradient(90deg, #3b82f6 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-12">

        {/* Header con saludo */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/30 rounded-full px-4 py-2 mb-6">
            <span className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" />
            <span className="text-blue-400 text-sm font-medium">Evaluación de Perfil Informático</span>
          </div>
          <h1 className="text-5xl font-bold text-white mb-4">
            ¡Bienvenido, <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent capitalize">{user}</span>!
          </h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            A continuación realizarás una evaluación de <span className="text-white font-medium">37 preguntas</span> que determinará tu perfil predominante en el área de la informática.
          </p>
        </div>

        {/* Sección: Cómo funciona */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-white text-center mb-8">
            ¿Cómo funciona?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {pasos.map((paso, i) => (
              <div key={i} className="relative bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-blue-500/40 transition-all duration-300">
                <span className="text-4xl font-black bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent block mb-3">
                  {paso.numero}
                </span>
                <h3 className="text-white font-semibold mb-2">{paso.titulo}</h3>
                <p className="text-slate-400 text-sm">{paso.descripcion}</p>
                {i < pasos.length - 1 && (
                  <div className="hidden md:block absolute -right-2 top-1/2 -translate-y-1/2 text-slate-600 text-xl z-10">→</div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Sección: Los 4 perfiles */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-white text-center mb-8">
            Los 4 perfiles
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {perfiles.map((perfil, i) => (
              <div
                key={i}
                className={`${perfil.bg} ${perfil.border} border rounded-2xl p-6 hover:scale-105 transition-all duration-300`}
              >
                <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br ${perfil.color} mb-4 text-2xl shadow-lg`}>
                  {perfil.icon}
                </div>
                <h3 className="text-white font-bold text-lg mb-2">{perfil.nombre}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{perfil.descripcion}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA - Botón comenzar */}
<div className="text-center">
  <div className="relative inline-block">
    <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500 rounded-2xl opacity-75 blur-sm animate-pulse" />
    <button
      onClick={onStart}
      className="relative bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-bold text-lg px-12 py-4 rounded-2xl transition-all duration-300 shadow-lg shadow-blue-500/25 hover:shadow-blue-500/50 hover:scale-105 active:scale-95"
    >
      🚀 Comenzar evaluación
    </button>
  </div>
  <p className="text-slate-500 text-sm mt-4">
    Duración aproximada: 10 minutos
  </p>
</div>

      </div>
    </div>
  )
}

export default Welcome