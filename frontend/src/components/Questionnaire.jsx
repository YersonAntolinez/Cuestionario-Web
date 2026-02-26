import { useState, useEffect, useCallback } from 'react'
import questions from '../data/questions'
import { calcularResultados } from '../utils/scoring'

function Questionnaire({ onFinish }) {
  const [current, setCurrent] = useState(0)
  const [respuestas, setRespuestas] = useState({})
  const [selected, setSelected] = useState(null)

  const pregunta = questions[current]
  const progreso = Math.round(((current) / questions.length) * 100)

  const handleSelect = (valor) => {
    setSelected(valor)
  }

  const handleNext = useCallback(() => {
    if (selected === null) return
    const nuevasRespuestas = { ...respuestas, [pregunta.id]: selected }
    setRespuestas(nuevasRespuestas)

    if (current + 1 < questions.length) {
      setCurrent(current + 1)
      setSelected(null)
    } else {
      const resultados = calcularResultados(nuevasRespuestas, questions)
      onFinish(resultados, nuevasRespuestas)
    }
  }, [selected, current, respuestas, pregunta, onFinish])

  const handlePrev = () => {
    if (current === 0) return
    setCurrent(current - 1)
    setSelected(null)
  }

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Enter' && selected !== null) {
        handleNext()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selected, current, respuestas, handleNext])
  

  return (
    <div className="min-h-screen bg-slate-950 relative overflow-hidden flex flex-col">

      {/* Fondo */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="absolute rounded-full opacity-10 animate-pulse"
            style={{
              width: `${150 + i * 80}px`, height: `${150 + i * 80}px`,
              background: `radial-gradient(circle, ${['#3b82f6','#8b5cf6','#06b6d4','#6366f1'][i]}, transparent)`,
              top: `${[10, 70, 30, 80][i]}%`, left: `${[80, 10, 50, 70][i]}%`,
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

      {/* Barra de progreso */}
      <div className="relative z-10 w-full bg-slate-900 border-b border-slate-800">
        <div className="max-w-3xl mx-auto px-6 py-4 flex items-center justify-between mb-1">
          <span className="text-slate-400 text-sm">Pregunta <span className="text-white font-bold">{current + 1}</span> de {questions.length}</span>
          <span className="text-slate-400 text-sm">{progreso}% completado</span>
        </div>
        <div className="w-full h-1 bg-slate-800">
          <div
            className="h-1 bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-500"
            style={{ width: `${progreso}%` }}
          />
        </div>
      </div>

      {/* Contenido principal */}
      <div className="relative z-10 flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-3xl">

          {/* Card de pregunta */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-10 shadow-2xl mb-8">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-4xl font-black bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
                {String(current + 1).padStart(2, '0')}
              </span>
              <div className="h-8 w-px bg-slate-700" />
              <span className="text-slate-400 text-sm">Selecciona qué tan bien te describe</span>
            </div>
            <p className="text-white text-xl font-medium leading-relaxed">
              {pregunta.texto}
            </p>
          </div>

          {/* Escala 1-10 */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8">
            <div className="flex justify-between text-xs text-slate-500 mb-4 px-1">
              <span>Poco se parece a mí</span>
              <span>Neutral</span>
              <span>Se parece mucho a mí</span>
            </div>
            <div className="grid grid-cols-10 gap-2">
              {[1,2,3,4,5,6,7,8,9,10].map((valor) => (
                <button
                  key={valor}
                  onClick={() => handleSelect(valor)}
                  className={`
                    aspect-square rounded-xl font-bold text-sm transition-all duration-200
                    ${selected === valor
                      ? 'bg-gradient-to-br from-blue-500 to-purple-600 text-white scale-110 shadow-lg shadow-blue-500/30'
                      : 'bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-white hover:scale-105'
                    }
                  `}
                >
                  {valor}
                </button>
              ))}
            </div>
          </div>

          {/* Botones navegación */}
          
          <div className="flex justify-between mt-6">
            <button
              onClick={handlePrev}
              disabled={current === 0}
              className="px-6 py-3 rounded-xl border border-slate-700 text-slate-400 hover:text-white hover:border-slate-500 disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-200"
            >
              ← Anterior
            </button>
            <button
              onClick={handleNext}
              disabled={selected === null}
              className="px-10 py-4 rounded-lg bg-gradient-to-b from-blue-500 to-blue-600 hover:from-blue-400 hover:to-blue-500 text-white font-bold text-lg disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-200 active:scale-95 shadow-[0_4px_0_0_rgba(59,130,246,0.6),inset_0_1px_0_0_rgba(255,255,255,0.3)] hover:shadow-[0_6px_0_0_rgba(59,130,246,0.8),inset_0_1px_0_0_rgba(255,255,255,0.3)] border-b-4 border-blue-700 active:border-b-2 active:translate-y-1"
            >
              {current + 1 === questions.length ? '🏁 Ver resultados' : '⏎ Siguiente'}
            </button>
          </div>

        </div>
      </div>
    </div>
  )
}

export default Questionnaire