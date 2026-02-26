import { useState } from 'react'
import Login from './components/Login'
import Welcome from './components/Welcome'
import Questionnaire from './components/Questionnaire'
import Results from './components/Results'
import Success from './components/Success'
import AdminPanel from './components/AdminPanel'

function App() {
  const [user, setUser] = useState(null)
  const [rol, setRol] = useState(null)
  const [screen, setScreen] = useState('login')
  const [resultados, setResultados] = useState(null)

  const handleLogin = (username, userRol) => {
    setUser(username)
    setRol(userRol)
    setScreen(userRol === 'admin' ? 'admin' : 'welcome')
  }

  const handleFinish = (res) => {
    localStorage.setItem(`resultado_${user}`, JSON.stringify(res))
    setResultados(res)
    setScreen('success')
  }

  const handleLogout = () => {
    setUser(null)
    setRol(null)
    setResultados(null)
    setScreen('login')
  }

  if (screen === 'login')    return <Login onLogin={handleLogin} />
  if (screen === 'admin')    return <AdminPanel onLogout={handleLogout} />
  if (screen === 'welcome')  return <Welcome user={user} onStart={() => setScreen('questionnaire')} />
  if (screen === 'questionnaire') return <Questionnaire user={user} onFinish={handleFinish} />
  if (screen === 'success')  return <Success user={user} onLogout={handleLogout} />
}

export default App