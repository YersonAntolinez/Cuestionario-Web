import { useState } from 'react'
import Login from './components/Login'
import Welcome from './components/Welcome'
import Questionnaire from './components/Questionnaire'
import Success from './components/Success'
import AdminPanel from './components/AdminPanel'

function App() {
  const [user, setUser] = useState(null)
  const [_userRol, _setUserRol] = useState(null)
  const [documento, setDocumento] = useState(null)
  const [screen, setScreen] = useState('login')

  const handleLogin = (nombre, rol, doc) => {
    setUser(nombre)
    _setUserRol(rol)
    setDocumento(doc)
    setScreen(rol === 'admin' ? 'admin' : 'welcome')
  }

  const handleFinish = (res, respuestas) => {
    const key = `resultado_${documento}`
    const historial = JSON.parse(localStorage.getItem(key) || '[]')
    const nuevoIntento = {
      ...res,
      nombre: user,
      documento,
      fecha: new Date().toLocaleDateString('es-CO'),
      hora: new Date().toLocaleTimeString('es-CO'),
      respuestas,
    }
    historial.push(nuevoIntento)
    localStorage.setItem(key, JSON.stringify(historial))
    setScreen('success')
  }

  const handleLogout = () => {
    setUser(null)
    _setUserRol(null)
    setDocumento(null)
    setScreen('login')
  }

  if (screen === 'login')         return <Login onLogin={handleLogin} />
  if (screen === 'admin')         return <AdminPanel onLogout={handleLogout} />
  if (screen === 'welcome')       return <Welcome user={user} onStart={() => setScreen('questionnaire')} />
  if (screen === 'questionnaire') return <Questionnaire onFinish={handleFinish} />
  if (screen === 'success')       return <Success user={user} onLogout={handleLogout} />
}

export default App