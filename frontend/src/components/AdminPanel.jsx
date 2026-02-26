const PERFIL_CONFIG = {
  Ideador:       { acento: '#8b5cf6', icon: '💡' },
  Clarificador:  { acento: '#06b6d4', icon: '🔍' },
  Desarrollador: { acento: '#22c55e', icon: '🧑‍💻' },
  Implementador: { acento: '#f97316', icon: '🔧' },
}

function RadarChartSmall({ datos, acento }) {
  const cx = 100, cy = 100, r = 70
  const labels = ['Ideador', 'Clarificador', 'Desarrollador', 'Implementador']
  const valores = [datos.b, datos.a, datos.c, datos.d]
  const angulos = labels.map((_, i) => (Math.PI * 2 * i) / labels.length - Math.PI / 2)
  const puntos = (escala) =>
    angulos.map((ang, i) => [cx + (valores[i] / 10) * escala * Math.cos(ang), cy + (valores[i] / 10) * escala * Math.sin(ang)])
  const toPath = (pts) => pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0]},${p[1]}`).join(' ') + 'Z'
  const gridLevels = [2, 4, 6, 8, 10]

  return (
    <svg viewBox="0 0 200 200" className="w-full">
      {gridLevels.map((n) => <path key={n} d={toPath(puntos(r * n / 10))} fill="none" stroke="#334155" strokeWidth="0.8" />)}
      {angulos.map((ang, i) => <line key={i} x1={cx} y1={cy} x2={cx + r * Math.cos(ang)} y2={cy + r * Math.sin(ang)} stroke="#334155" strokeWidth="0.8" />)}
      <path d={toPath(puntos(r))} fill={acento + '30'} stroke={acento} strokeWidth="2" />
      {puntos(r).map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r="3" fill={acento} stroke="#fff" strokeWidth="1.5" />)}
      {angulos.map((ang, i) => (
        <text key={i} x={cx + (r + 18) * Math.cos(ang)} y={cy + (r + 18) * Math.sin(ang)}
          textAnchor="middle" dominantBaseline="middle" fill="#94a3b8" fontSize="8" fontWeight="bold">
          {labels[i]}
        </text>
      ))}
    </svg>
  )
}

function AdminPanel({ onLogout }) {
  const usuarios = ['usuario1', 'usuario2', 'usuario3', 'usuario4', 'usuario5']
  const resultados = usuarios
    .map((u) => {
      const data = localStorage.getItem(`resultado_${u}`)
      return data ? { username: u, ...JSON.parse(data) } : null
    })
    .filter(Boolean)

  const conteoPerfiles = resultados.reduce((acc, r) => {
    acc[r.perfilPredominate] = (acc[r.perfilPredominate] || 0) + 1
    return acc
  }, {})

  return (
    <div className="min-h-screen bg-slate-950 relative overflow-hidden">
      <div className="absolute inset-0 opacity-5 pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(#3b82f6 1px, transparent 1px), linear-gradient(90deg, #3b82f6 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-10">

        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <div>
            <div className="inline-flex items-center gap-2 border border-blue-500/30 bg-blue-500/10 rounded-full px-4 py-2 mb-3">
              <span className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" />
              <span className="text-blue-400 text-sm font-medium">Panel de Administrador</span>
            </div>
            <h1 className="text-4xl font-black text-white">Resultados de Evaluaciones</h1>
            <p className="text-slate-400 mt-1">{resultados.length} de {usuarios.length} usuarios han completado la encuesta</p>
          </div>
          <button onClick={onLogout}
            className="px-5 py-2.5 rounded-xl border border-slate-700 text-slate-400 hover:text-white hover:border-slate-500 transition-all duration-200 text-sm">
            Cerrar sesión
          </button>
        </div>

        {/* Comparativa general */}
        {resultados.length > 0 && (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-8">
            <h2 className="text-white font-bold text-lg mb-4">Comparativa general</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {Object.entries(PERFIL_CONFIG).map(([perfil, cfg]) => (
                <div key={perfil} className="rounded-xl p-4 text-center"
                  style={{ background: cfg.acento + '15', border: `1px solid ${cfg.acento}30` }}>
                  <div className="text-3xl mb-1">{cfg.icon}</div>
                  <div className="text-2xl font-black" style={{ color: cfg.acento }}>
                    {conteoPerfiles[perfil] || 0}
                  </div>
                  <div className="text-slate-400 text-sm">{perfil}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Sin resultados */}
        {resultados.length === 0 && (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">📭</div>
            <h2 className="text-white text-2xl font-bold mb-2">Sin resultados aún</h2>
            <p className="text-slate-400">Ningún usuario ha completado la encuesta todavía.</p>
          </div>
        )}

        {/* Cards de usuarios */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {resultados.map((r) => {
            const cfg = PERFIL_CONFIG[r.perfilPredominate]
            return (
              <div key={r.username} className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-slate-600 transition-all duration-300">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-white text-sm"
                      style={{ background: cfg.acento + '30', border: `1px solid ${cfg.acento}50` }}>
                      {r.username.replace('usuario', 'U')}
                    </div>
                    <div>
                      <p className="text-white font-semibold capitalize">{r.username}</p>
                      <p className="text-slate-500 text-xs">Encuesta completada</p>
                    </div>
                  </div>
                  <span className="text-xl">{cfg.icon}</span>
                </div>

                <div className="mb-4">
                  <RadarChartSmall datos={r.puntajesNormalizados} acento={cfg.acento} />
                </div>

                <div className="text-center">
                  <span className="text-sm font-bold px-4 py-1.5 rounded-full"
                    style={{ background: cfg.acento + '20', color: cfg.acento, border: `1px solid ${cfg.acento}40` }}>
                    {cfg.icon} {r.perfilPredominate}
                  </span>
                  {r.esMixto && (
                    <p className="text-slate-500 text-xs mt-2">Mixto con {r.perfilSecundario}</p>
                  )}
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2">
                  {[
                    { label: 'Ideador', val: r.puntajesNormalizados.b, acento: '#8b5cf6' },
                    { label: 'Clarificador', val: r.puntajesNormalizados.a, acento: '#06b6d4' },
                    { label: 'Desarrollador', val: r.puntajesNormalizados.c, acento: '#22c55e' },
                    { label: 'Implementador', val: r.puntajesNormalizados.d, acento: '#f97316' },
                  ].map((item) => (
                    <div key={item.label} className="bg-slate-800 rounded-lg px-3 py-2">
                      <div className="flex justify-between items-center">
                        <span className="text-slate-400 text-xs">{item.label}</span>
                        <span className="text-xs font-bold" style={{ color: item.acento }}>{item.val}</span>
                      </div>
                      <div className="w-full bg-slate-700 rounded-full h-1 mt-1">
                        <div className="h-1 rounded-full transition-all duration-500"
                          style={{ width: `${(item.val / 10) * 100}%`, background: item.acento }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default AdminPanel