import { useRef } from 'react'
import * as XLSX from 'xlsx'
import questions from '../data/questions'

const PERFIL_CONFIG = {
  Ideador:       { acento: '#8b5cf6', icon: '💡' },
  Clarificador:  { acento: '#06b6d4', icon: '🔍' },
  Desarrollador: { acento: '#22c55e', icon: '🧑‍💻' },
  Implementador: { acento: '#f97316', icon: '🔧' },
}

const ROL_NOMBRES = { a: 'Clarificador', b: 'Ideador', c: 'Desarrollador', d: 'Implementador' }
const ROL_COLORES = { a: 'BDD7EE', b: 'E2EFDA', c: 'FFF2CC', d: 'FCE4D6' }

function RadarChartSmall({ datos, acento }) {
  const cx = 100, cy = 100, r = 70
  const labels = ['Ideador', 'Clarificador', 'Desarrollador', 'Implementador']
  const valores = [datos.b, datos.a, datos.c, datos.d]
  const angulos = labels.map((_, i) => (Math.PI * 2 * i) / labels.length - Math.PI / 2)
  const puntos = (escala) =>
    angulos.map((ang, i) => [cx + (valores[i] / 10) * escala * Math.cos(ang), cy + (valores[i] / 10) * escala * Math.sin(ang)])
  const toPath = (pts) => pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0]},${p[1]}`).join(' ') + 'Z'
  return (
    <svg viewBox="0 0 200 200" className="w-full">
      {[2,4,6,8,10].map((n) => <path key={n} d={toPath(puntos(r * n / 10))} fill="none" stroke="#334155" strokeWidth="0.8" />)}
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

function exportarUsuarioExcel(intento) {
  const wb = XLSX.utils.book_new()
  const pn = intento.puntajesNormalizados

  const resumen = [
    ['Clarificador', pn.a],
    ['Ideador', pn.b],
    ['Desarrollador', pn.c],
    ['Implementador', pn.d],
  ]

  const filas = []

  // Encabezado
  filas.push([`Test Ingenieria de Software - Sistema de Identificacion de Perfiles`])
  filas.push([`Nombre: ${intento.nombre}`, '', '', '', '', '', '', '', '', `Documento: ${intento.documento}`, '', '', '', '', `Fecha: ${intento.fecha}   Hora: ${intento.hora}`])
  filas.push([`Perfil Predominante: ${intento.perfilPredominate}`])
  filas.push([
    `Clarificador: ${pn.a}`, '', '', '', '',
    `Ideador: ${pn.b}`, '', '', '', '',
    `Desarrollador: ${pn.c}`, '', '', '', '',
    `Implementador: ${pn.d}`,
  ])
  filas.push([])

  // Encabezado escala
  filas.push([
    'Preguntas', '', '', '', '', '', '', '',
    '1', '2', '3', '4', '5', '6', '7', '8', '9', '10',
    'Puntaje', 'Rol',
    'Clarificador', 'Ideador', 'Desarrollador', 'Implementador',
  ])

  // Calcular totales por rol
  const totales = { a: 0, b: 0, c: 0, d: 0 }

  questions.forEach((q, idx) => {
    const respRaw = intento.respuestas?.[q.id] ?? 0
    const puntaje = q.invertida ? 11 - respRaw : respRaw
    totales[q.rol] += puntaje

    const marcas = Array(10).fill('')
    marcas[respRaw - 1] = 'X'

    filas.push([
      `${idx + 1}. ${q.texto}`, '', '', '', '', '', '', '',
      ...marcas,
      puntaje,
      ROL_NOMBRES[q.rol],
      '', '', '', '',
    ])
  })

  // Fila de totales
  filas.push([])
  filas.push([
    'PUNTAJES TOTALES', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '',
    `Clarificador: ${totales.a}`,
    `Ideador: ${totales.b}`,
    `Desarrollador: ${totales.c}`,
    `Implementador: ${totales.d}`,
  ])

  const ws = XLSX.utils.aoa_to_sheet(filas)

  // Anchos de columna
  ws['!cols'] = [
    { wch: 55 }, ...Array(7).fill({ wch: 3 }),
    ...Array(10).fill({ wch: 5 }),
    { wch: 9 }, { wch: 14 },
    { wch: 13 }, { wch: 13 }, { wch: 13 }, { wch: 13 },
  ]

  XLSX.utils.book_append_sheet(wb, ws, 'Resultado')
  XLSX.writeFile(wb, `perfil_${intento.nombre.replace(/ /g, '_')}_${intento.documento}.xlsx`)
}

function exportarTodosExcel(historiales) {
  const wb = XLSX.utils.book_new()

  historiales.forEach((historial) => {
    historial.forEach((intento, idx) => {
      const pn = intento.puntajesNormalizados
      const filas = []

      filas.push([`Test Ingenieria de Software - Sistema de Identificacion de Perfiles`])
      filas.push([`Nombre: ${intento.nombre}`, '', '', '', '', '', '', '', '', `Documento: ${intento.documento}`, '', '', '', '', `Fecha: ${intento.fecha}   Hora: ${intento.hora}`])
      filas.push([`Perfil Predominante: ${intento.perfilPredominate}`])
      filas.push([
        `Clarificador: ${pn.a}`, '', '', '', '',
        `Ideador: ${pn.b}`, '', '', '', '',
        `Desarrollador: ${pn.c}`, '', '', '', '',
        `Implementador: ${pn.d}`,
      ])
      filas.push([])
      filas.push([
        'Preguntas', '', '', '', '', '', '', '',
        '1','2','3','4','5','6','7','8','9','10',
        'Puntaje', 'Rol',
      ])

      const totales = { a: 0, b: 0, c: 0, d: 0 }
      questions.forEach((q, qi) => {
        const respRaw = intento.respuestas?.[q.id] ?? 0
        const puntaje = q.invertida ? 11 - respRaw : respRaw
        totales[q.rol] += puntaje
        const marcas = Array(10).fill('')
        marcas[respRaw - 1] = 'X'
        filas.push([`${qi + 1}. ${q.texto}`, '', '', '', '', '', '', '', ...marcas, puntaje, ROL_NOMBRES[q.rol]])
      })

      filas.push([])
      filas.push(['PUNTAJES TOTALES', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '',
        `Clarificador: ${totales.a}`, `Ideador: ${totales.b}`, `Desarrollador: ${totales.c}`, `Implementador: ${totales.d}`])

      const ws = XLSX.utils.aoa_to_sheet(filas)
      ws['!cols'] = [{ wch: 55 }, ...Array(7).fill({ wch: 3 }), ...Array(10).fill({ wch: 5 }), { wch: 9 }, { wch: 14 }]

      const sheetName = `${intento.nombre.slice(0, 15)}_${idx + 1}`.replace(/[\\/*?[\]]/g, '')
      XLSX.utils.book_append_sheet(wb, ws, sheetName)
    })
  })

  XLSX.writeFile(wb, `resultados_todos_${new Date().toLocaleDateString('es-CO').replace(/\//g, '-')}.xlsx`)
}

function AdminPanel({ onLogout }) {
  const importRef = useRef()

  const todosLosHistoriales = Object.keys(localStorage)
    .filter((key) => key.startsWith('resultado_'))
    .map((key) => JSON.parse(localStorage.getItem(key)))
    .filter(Array.isArray)

  const ultimosPorUsuario = todosLosHistoriales.map((h) => h[h.length - 1])

  const conteoPerfiles = ultimosPorUsuario.reduce((acc, r) => {
    acc[r.perfilPredominate] = (acc[r.perfilPredominate] || 0) + 1
    return acc
  }, {})

  const importarExcel = (e) => {
    const file = e.target.files[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (evt) => {
      try {
        const wb = XLSX.read(evt.target.result, { type: 'binary' })
        const ws = wb.Sheets[wb.SheetNames[0]]
        const filas = XLSX.utils.sheet_to_json(ws)
        filas.forEach((fila) => {
          const doc = String(fila['Documento'] || '').trim()
          if (!doc) return
          const key = `resultado_${doc}`
          const historial = JSON.parse(localStorage.getItem(key) || '[]')
          const yaExiste = historial.some((h) => h.fecha === fila['Fecha'] && h.hora === fila['Hora'])
          if (yaExiste) return
          const nuevoIntento = {
            nombre: fila['Nombre'] || 'Desconocido',
            documento: doc,
            fecha: fila['Fecha'] || '',
            hora: fila['Hora'] || '',
            perfilPredominate: fila['Perfil Predominante'] || '',
            perfilSecundario: fila['Perfil Secundario'] || '',
            esMixto: fila['Es Mixto'] === 'Sí',
            puntajesNormalizados: {
              b: fila['Puntaje Ideador'] || 0,
              a: fila['Puntaje Clarificador'] || 0,
              c: fila['Puntaje Desarrollador'] || 0,
              d: fila['Puntaje Implementador'] || 0,
            },
            respuestas: {},
          }
          historial.push(nuevoIntento)
          localStorage.setItem(key, JSON.stringify(historial))
        })
        alert(`✅ Importación completada.`)
        window.location.reload()
      } catch {
        alert('❌ Error al importar el archivo.')
      }
    }
    reader.readAsBinaryString(file)
    e.target.value = ''
  }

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
        <div className="flex items-center justify-between mb-10 flex-wrap gap-4">
          <div>
            <div className="inline-flex items-center gap-2 border border-blue-500/30 bg-blue-500/10 rounded-full px-4 py-2 mb-3">
              <span className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" />
              <span className="text-blue-400 text-sm font-medium">Panel de Administrador</span>
            </div>
            <h1 className="text-4xl font-black text-white">Resultados de Evaluaciones</h1>
            <p className="text-slate-400 mt-1">{ultimosPorUsuario.length} usuarios han completado la encuesta</p>
          </div>
          <div className="flex items-center gap-3 flex-wrap">
            <input ref={importRef} type="file" accept=".xlsx,.xls" onChange={importarExcel} className="hidden" />
            <button onClick={() => importRef.current.click()}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-green-500/40 bg-green-500/10 text-green-400 hover:bg-green-500/20 transition-all duration-200 text-sm font-medium">
              📥 Importar Excel
            </button>
            <button onClick={() => exportarTodosExcel(todosLosHistoriales)}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-purple-500/40 bg-purple-500/10 text-purple-400 hover:bg-purple-500/20 transition-all duration-200 text-sm font-medium">
              📤 Exportar todos
            </button>
            <button onClick={onLogout}
              className="px-5 py-2.5 rounded-xl border border-slate-700 text-slate-400 hover:text-white hover:border-slate-500 transition-all duration-200 text-sm">
              Cerrar sesión
            </button>
          </div>
        </div>

        {/* Comparativa general */}
        {ultimosPorUsuario.length > 0 && (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-8">
            <h2 className="text-white font-bold text-lg mb-4">Comparativa general</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {Object.entries(PERFIL_CONFIG).map(([perfil, cfg]) => (
                <div key={perfil} className="rounded-xl p-4 text-center"
                  style={{ background: cfg.acento + '15', border: `1px solid ${cfg.acento}30` }}>
                  <div className="text-3xl mb-1">{cfg.icon}</div>
                  <div className="text-2xl font-black" style={{ color: cfg.acento }}>{conteoPerfiles[perfil] || 0}</div>
                  <div className="text-slate-400 text-sm">{perfil}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Sin resultados */}
        {ultimosPorUsuario.length === 0 && (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">📭</div>
            <h2 className="text-white text-2xl font-bold mb-2">Sin resultados aún</h2>
            <p className="text-slate-400">Ningún usuario ha completado la encuesta todavía.</p>
          </div>
        )}

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {todosLosHistoriales.map((historial, index) => {
            const ultimo = historial[historial.length - 1]
            const cfg = PERFIL_CONFIG[ultimo.perfilPredominate]
            const iniciales = (ultimo.nombre || 'U').split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()

            return (
              <div key={index} className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-slate-600 transition-all duration-300">

                {/* Info usuario */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-white text-sm"
                      style={{ background: cfg.acento + '30', border: `1px solid ${cfg.acento}50` }}>
                      {iniciales}
                    </div>
                    <div>
                      <p className="text-white font-semibold capitalize">{ultimo.nombre}</p>
                      <p className="text-slate-500 text-xs">Doc: {ultimo.documento}</p>
                    </div>
                  </div>
                  <span className="text-xl">{cfg.icon}</span>
                </div>

                {/* Gráfica */}
                <div className="mb-3">
                  <RadarChartSmall datos={ultimo.puntajesNormalizados} acento={cfg.acento} />
                </div>

                {/* Perfil */}
                <div className="text-center mb-4">
                  <span className="text-sm font-bold px-4 py-1.5 rounded-full"
                    style={{ background: cfg.acento + '20', color: cfg.acento, border: `1px solid ${cfg.acento}40` }}>
                    {cfg.icon} {ultimo.perfilPredominate}
                  </span>
                  {ultimo.esMixto && <p className="text-slate-500 text-xs mt-2">Mixto con {ultimo.perfilSecundario}</p>}
                </div>

                {/* Puntajes */}
                <div className="grid grid-cols-2 gap-2 mb-4">
                  {[
                    { label: 'Ideador',       val: ultimo.puntajesNormalizados.b, acento: '#8b5cf6' },
                    { label: 'Clarificador',  val: ultimo.puntajesNormalizados.a, acento: '#06b6d4' },
                    { label: 'Desarrollador', val: ultimo.puntajesNormalizados.c, acento: '#22c55e' },
                    { label: 'Implementador', val: ultimo.puntajesNormalizados.d, acento: '#f97316' },
                  ].map((item) => (
                    <div key={item.label} className="bg-slate-800 rounded-lg px-3 py-2">
                      <div className="flex justify-between items-center">
                        <span className="text-slate-400 text-xs">{item.label}</span>
                        <span className="text-xs font-bold" style={{ color: item.acento }}>{item.val}</span>
                      </div>
                      <div className="w-full bg-slate-700 rounded-full h-1 mt-1">
                        <div className="h-1 rounded-full" style={{ width: `${(item.val / 10) * 100}%`, background: item.acento }} />
                      </div>
                    </div>
                  ))}
                </div>

                {/* Botón exportar individual */}
                <button
                  onClick={() => exportarUsuarioExcel(ultimo)}
                  className="w-full py-2 rounded-xl border border-purple-500/30 bg-purple-500/10 text-purple-400 hover:bg-purple-500/20 transition-all duration-200 text-xs font-medium mb-3">
                  📤 Exportar Excel de este usuario
                </button>

                {/* Histórico */}
                <div className="border-t border-slate-800 pt-3">
                  <p className="text-slate-400 text-xs font-medium mb-2">📋 Historial ({historial.length})</p>
                  <div className="space-y-1 max-h-32 overflow-y-auto">
                    {[...historial].reverse().map((intento, i) => {
                      const cfgI = PERFIL_CONFIG[intento.perfilPredominate]
                      return (
                        <div key={i} className="flex items-center justify-between bg-slate-800 rounded-lg px-3 py-1.5">
                          <div className="flex items-center gap-2">
                            <span className="text-xs">{cfgI.icon}</span>
                            <span className="text-xs font-medium" style={{ color: cfgI.acento }}>{intento.perfilPredominate}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-slate-500 text-xs">{intento.fecha} {intento.hora}</span>
                            <button
                              onClick={() => exportarUsuarioExcel(intento)}
                              className="text-purple-400 hover:text-purple-300 text-xs"
                              title="Exportar este intento">
                              📤
                            </button>
                          </div>
                        </div>
                      )
                    })}
                  </div>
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