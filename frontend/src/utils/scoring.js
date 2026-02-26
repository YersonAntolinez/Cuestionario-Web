export function calcularResultados(respuestas, preguntas) {
  const puntajes = { a: 0, b: 0, c: 0, d: 0 }
  const conteo   = { a: 0, b: 0, c: 0, d: 0 }

  preguntas.forEach((pregunta) => {
    const valor = respuestas[pregunta.id]
    if (valor === undefined) return

    const puntaje = pregunta.invertida ? 11 - valor : valor
    puntajes[pregunta.rol] += puntaje
    conteo[pregunta.rol]++
  })

  const normalizados = {
    a: conteo.a > 0 ? +(puntajes.a / conteo.a).toFixed(2) : 0,
    b: conteo.b > 0 ? +(puntajes.b / conteo.b).toFixed(2) : 0,
    c: conteo.c > 0 ? +(puntajes.c / conteo.c).toFixed(2) : 0,
    d: conteo.d > 0 ? +(puntajes.d / conteo.d).toFixed(2) : 0,
  }

  const roles = {
    a: 'Clarificador',
    b: 'Ideador',
    c: 'Desarrollador',
    d: 'Implementador',
  }

  const predominante = Object.entries(normalizados).sort((x, y) => y[1] - x[1])[0][0]
  const secundario   = Object.entries(normalizados).sort((x, y) => y[1] - x[1])[1][0]
  const esMixto      = Math.abs(normalizados[predominante] - normalizados[secundario]) <= 0.5

  return {
    puntajesBrutos: puntajes,
    puntajesNormalizados: normalizados,
    roles,
    perfilPredominate: roles[predominante],
    perfilSecundario: roles[secundario],
    esMixto,
  }
}