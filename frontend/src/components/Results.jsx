const PERFIL_CONFIG = {
  Ideador: {
    color: 'from-purple-600 to-violet-700',
    acento: '#8b5cf6',
    icon: '💡',
    descripcion: 'Eres una persona creativa y visionaria. Tienes una habilidad natural para generar ideas innovadoras y conectar conceptos de dominios distintos. Tu mayor fortaleza está en pensar más allá de lo convencional y proponer soluciones novedosas ante problemas complejos.',
    fortalezas: ['Pensamiento creativo', 'Innovación tecnológica', 'Visión de producto', 'Prototipado rápido'],
  },
  Clarificador: {
    color: 'from-cyan-600 to-blue-700',
    acento: '#06b6d4',
    icon: '🔍',
    descripcion: 'Eres analítico y preciso. Tienes una habilidad excepcional para estructurar información, identificar inconsistencias y convertir el caos en claridad. Tu fortaleza está en entender profundamente los problemas antes de actuar.',
    fortalezas: ['Análisis de requerimientos', 'Modelado de datos', 'Documentación formal', 'Control de calidad'],
  },
  Desarrollador: {
    color: 'from-green-600 to-emerald-700',
    acento: '#22c55e',
    icon: '🧑‍💻',
    descripcion: 'Eres técnico y resolutivo. Tu mayor fortaleza es construir soluciones funcionales a través del código. Disfrutas resolver problemas complejos con lógica y precisión, siendo el puente entre el diseño y el producto final.',
    fortalezas: ['Programación', 'Diseño de algoritmos', 'Integración de APIs', 'Optimización de sistemas'],
  },
  Implementador: {
    color: 'from-orange-600 to-amber-700',
    acento: '#f97316',
    icon: '🔧',
    descripcion: 'Eres ejecutor y disciplinado. Tu fortaleza está en convertir planes en resultados tangibles. Eres confiable, metódico y tienes una alta capacidad para llevar proyectos a su fase final con orden y eficiencia.',
    fortalezas: ['Gestión de tareas', 'Despliegue de sistemas', 'Administración de infraestructura', 'Control operativo'],
  },
}

function RadarChart({ datos, acento }) {
  const cx = 200, cy = 200, r = 150
  const labels = ['Ideador', 'Clarificador', 'Desarrollador', 'Implementador']
  const valores = [datos.b, datos.a, datos.c, datos.d]
  const angulos = labels.map((_, i) => (Math.PI * 2 * i) / labels.length - Math.PI / 2)

  const puntos = (escala) =>
    angulos.map((ang, i) => {
      const val = (valores[i] / 10) * escala
      return [cx + val * Math.cos(ang), cy + val * Math.sin(ang)]
    })

  const toPath = (pts) => pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0]},${p[1]}`).join(' ') + 'Z'

  const gridLevels = [2, 4, 6, 8, 10]

  return (
    <svg viewBox="0 0 400 400" className="w-full max-w-sm mx-auto">
      {/* Grid */}
      {gridLevels.map((nivel) => (
        <path key={nivel} d={toPath(puntos(r * nivel / 10))}
          fill="none" stroke="#334155" strokeWidth="1" />
      ))}
      {/* Ejes */}
      {angulos.map((ang, i) => (
        <line key={i} x1={cx} y1={cy}
          x2={cx + r * Math.cos(ang)} y2={cy + r * Math.sin(ang)}
          stroke="#334155" strokeWidth="1" />
      ))}
      {/* Área del perfil */}
      <path d={toPath(puntos(r))} fill={acento + '30'} stroke={acento} strokeWidth="2.5" />
      {/* Puntos */}
      {puntos(r).map((p, i) => (
        <circle key={i} cx={p[0]} cy={p[1]} r="5" fill={acento} stroke="#fff" strokeWidth="2" />
      ))}
      {/* Labels */}
      {angulos.map((ang, i) => {
        const lx = cx + (r + 28) * Math.cos(ang)
        const ly = cy + (r + 28) * Math.sin(ang)
        return (
          <text key={i} x={lx} y={ly} textAnchor="middle" dominantBaseline="middle"
            fill="#e2e8f0" fontSize="13" fontWeight="bold">
            {labels[i]}
          </text>
        )
      })}
      {/* Valores en los puntos */}
      {puntos(r).map((p, i) => (
        <text key={i} x={p[0]} y={p[1] - 12} textAnchor="middle"
          fill={acento} fontSize="11" fontWeight="bold">
          {valores[i]}
        </text>
      ))}
    </svg>
  )
}

function Results({ user, resultados, onRestart }) {
  const config = PERFIL_CONFIG[resultados.perfilPredominate]
  const { puntajesNormalizados } = resultados

  return (
    <div className="min-h-screen relative overflow-hidden"
      style={{ background: `linear-gradient(135deg, #0f172a 0%, ${config.acento}22 50%, #0f172a 100%)` }}>

      {/* Fondo animado */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="absolute rounded-full animate-pulse"
            style={{
              width: `${200 + i * 100}px`, height: `${200 + i * 100}px`,
              background: `radial-gradient(circle, ${config.acento}30, transparent)`,
              top: `${[10, 60, 30, 80, 50][i]}%`, left: `${[80, 10, 50, 70, 30][i]}%`,
              animationDelay: `${i * 0.8}s`, animationDuration: `${3 + i}s`,
              transform: 'translate(-50%, -50%)',
            }}
          />
        ))}
        <div className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: 'linear-gradient(#3b82f6 1px, transparent 1px), linear-gradient(90deg, #3b82f6 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 py-12">

        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 border rounded-full px-4 py-2 mb-6"
            style={{ borderColor: config.acento + '50', background: config.acento + '15' }}>
            <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: config.acento }} />
            <span className="text-sm font-medium" style={{ color: config.acento }}>Evaluación completada</span>
          </div>
          <p className="text-slate-400 text-lg mb-2">
            Resultados de <span className="text-white font-semibold capitalize">{user}</span>
          </p>
          <h1 className="text-5xl font-black text-white">Tu perfil predominante es</h1>
        </div>

        {/* Perfil predominante */}
        <div className="relative mb-10">
          <div className="absolute -inset-0.5 rounded-3xl blur-sm animate-pulse"
            style={{ background: `linear-gradient(135deg, ${config.acento}, transparent)` }} />
          <div className="relative bg-slate-900/90 border rounded-3xl p-10 text-center"
            style={{ borderColor: config.acento + '40' }}>
            <div className="text-7xl mb-4">{config.icon}</div>
            <h2 className={`text-5xl font-black bg-gradient-to-r ${config.color} bg-clip-text text-transparent mb-4`}>
              {resultados.perfilPredominate}
            </h2>
            {resultados.esMixto && (
              <p className="text-slate-400 text-sm mb-4">
                Perfil mixto con <span className="text-white font-medium">{resultados.perfilSecundario}</span>
              </p>
            )}
            <p className="text-slate-300 text-lg max-w-2xl mx-auto leading-relaxed mb-8">
              {config.descripcion}
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {config.fortalezas.map((f, i) => (
                <span key={i} className="text-sm px-4 py-2 rounded-full font-medium"
                  style={{ background: config.acento + '20', color: config.acento, border: `1px solid ${config.acento}40` }}>
                  {f}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Gráfica radar SVG */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-8 mb-8">
          <h3 className="text-white font-bold text-xl text-center mb-6">Distribución de tu perfil</h3>
          <RadarChart datos={puntajesNormalizados} acento={config.acento} />
        </div>

        {/* Botón reiniciar */}
        <div className="text-center">
          <button onClick={onRestart}
            className="px-10 py-4 rounded-2xl border-2 text-white font-bold text-lg hover:scale-105 active:scale-95 transition-all duration-300"
            style={{ borderColor: config.acento, background: config.acento + '20' }}>
            🔄 Realizar evaluación nuevamente
          </button>
        </div>

      </div>
    </div>
  )
}

export default Results