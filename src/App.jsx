import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import LoginPage from './components/LoginPage'
import RegisterPage from './components/RegisterPage'
import HomePage from './components/HomePage'
import VagasPage from './components/VagasPage'
import EmpresasPage from './components/EmpresasPage'
import PerfilPage from './components/PerfilPage'
import PerfilEmpresarialPage from './components/PerfilEmpresarialPage'
import './App.css'

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-900 text-white">
        <Routes>
          <Route path="/" element={<LoginPage />} />
          <Route path="/criar-conta" element={<RegisterPage />} />
          <Route path="/home" element={<HomePage />} />
          <Route path="/vagas" element={<VagasPage />} />
          <Route path="/empresas" element={<EmpresasPage />} />
          <Route path="/perfil" element={<PerfilPage />} />
          <Route path="/perfil-empresarial" element={<PerfilEmpresarialPage />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App
