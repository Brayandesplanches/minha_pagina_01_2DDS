import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { BarChart3 } from 'lucide-react'

const LoginPage = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  const handleLogin = (e) => {
    e.preventDefault()
    // Simular login e redirecionar para home
    navigate('/home')
  }

  const handlePerfilEmpresa = () => {
    navigate('/perfil-empresarial')
  }

  const handlePerfilEstudante = () => {
    navigate('/home')
  }

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        {/* Logo e título */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-red-500 rounded-lg mb-4">
            <BarChart3 className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">NEXUS</h1>
          <p className="text-gray-400">Conectando talentos e oportunidades</p>
        </div>

        {/* Formulário de login */}
        <div className="bg-gray-800 rounded-lg p-6 mb-6">
          <h2 className="text-xl font-semibold text-white mb-2">Entrar na sua conta</h2>
          <p className="text-gray-400 mb-6">Entre para acessar suas oportunidades</p>
          
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <Label htmlFor="email" className="text-white">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="seu.email@exemplo.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-gray-700 border-gray-600 text-white placeholder-gray-400"
              />
            </div>
            
            <div>
              <Label htmlFor="password" className="text-white">Senha</Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="bg-gray-700 border-gray-600 text-white placeholder-gray-400"
              />
            </div>
            
            <Button type="submit" className="w-full bg-red-500 hover:bg-red-600 text-white">
              Entrar
            </Button>
          </form>
          
          <div className="text-center my-4">
            <span className="text-gray-400">ou</span>
          </div>
          
          <div className="text-center mb-4">
            <span className="text-gray-400">Acesso rápido:</span>
          </div>
          
          <div className="space-y-2">
            <Button 
              onClick={handlePerfilEmpresa}
              className="w-full bg-purple-600 hover:bg-purple-700 text-white"
            >
              Perfil Empresa
            </Button>
            <Button 
              onClick={handlePerfilEstudante}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white"
            >
              Perfil Estudante
            </Button>
          </div>
        </div>

        <div className="text-center">
          <span className="text-gray-400">Ainda não tem uma conta? </span>
          <button 
            onClick={() => navigate('/criar-conta')}
            className="text-red-500 hover:text-red-400 underline"
          >
            Criar conta gratuita
          </button>
        </div>
      </div>
    </div>
  )
}

export default LoginPage
