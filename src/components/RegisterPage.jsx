import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { BarChart3, User, Building } from 'lucide-react'

const RegisterPage = () => {
  const [step, setStep] = useState('choose') // 'choose', 'student', 'company'
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  })
  const navigate = useNavigate()

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Simular registro e redirecionar
    if (step === 'student') {
      navigate('/home')
    } else if (step === 'company') {
      navigate('/perfil-empresarial')
    }
  }

  if (step === 'choose') {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center px-4">
        <div className="w-full max-w-md">
          {/* Logo e título */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-red-500 rounded-lg mb-4">
              <BarChart3 className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-white mb-2">Criar Conta</h1>
            <p className="text-gray-400">Junte-se ao NEXUS</p>
          </div>

          {/* Escolha do tipo de conta */}
          <div className="bg-gray-800 rounded-lg p-6 mb-6">
            <h2 className="text-xl font-semibold text-white mb-2">Escolha o tipo de conta</h2>
            <p className="text-gray-400 mb-6">Selecione como você deseja usar o NEXUS</p>
            
            <div className="space-y-3">
              <Button 
                onClick={() => setStep('student')}
                className="w-full bg-green-600 hover:bg-green-700 text-white p-4 h-auto flex items-center justify-start"
              >
                <User className="w-6 h-6 mr-3" />
                <div className="text-left">
                  <div className="font-semibold">Estudante/Estagiário</div>
                  <div className="text-sm opacity-80">Buscar vagas e oportunidades</div>
                </div>
              </Button>
              
              <Button 
                onClick={() => setStep('company')}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white p-4 h-auto flex items-center justify-start"
              >
                <Building className="w-6 h-6 mr-3" />
                <div className="text-left">
                  <div className="font-semibold">Empresa</div>
                  <div className="text-sm opacity-80">Publicar vagas e encontrar talentos</div>
                </div>
              </Button>
            </div>
            
            <div className="text-center mt-6">
              <button 
                onClick={() => navigate('/')}
                className="text-orange-500 hover:text-orange-400 underline"
              >
                ← Voltar para login
              </button>
            </div>
          </div>

          <div className="text-center">
            <span className="text-gray-400">Já tem uma conta? </span>
            <button 
              onClick={() => navigate('/')}
              className="text-red-500 hover:text-red-400 underline"
            >
              Fazer login
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        {/* Logo e título */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-red-500 rounded-lg mb-4">
            <BarChart3 className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">Criar Conta</h1>
          <p className="text-gray-400">Junte-se ao NEXUS</p>
        </div>

        {/* Formulário de registro */}
        <div className="bg-gray-800 rounded-lg p-6 mb-6">
          <div className="flex items-center mb-4">
            <button 
              onClick={() => setStep('choose')}
              className="text-orange-500 hover:text-orange-400 mr-2"
            >
              ← Voltar
            </button>
          </div>
          
          <h2 className="text-xl font-semibold text-white mb-2">
            Criar conta de {step === 'student' ? 'Estudante' : 'Empresa'}
          </h2>
          <p className="text-gray-400 mb-6">Preencha seus dados para começar</p>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="name" className="text-white">
                {step === 'student' ? 'Nome Completo' : 'Nome da Empresa'}
              </Label>
              <Input
                id="name"
                name="name"
                type="text"
                placeholder={step === 'student' ? 'João Silva' : 'Empresa LTDA'}
                value={formData.name}
                onChange={handleInputChange}
                className="bg-gray-700 border-gray-600 text-white placeholder-gray-400"
              />
            </div>
            
            <div>
              <Label htmlFor="email" className="text-white">Email</Label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="seu.email@exemplo.com"
                value={formData.email}
                onChange={handleInputChange}
                className="bg-gray-700 border-gray-600 text-white placeholder-gray-400"
              />
            </div>
            
            <div>
              <Label htmlFor="phone" className="text-white">Telefone</Label>
              <Input
                id="phone"
                name="phone"
                type="tel"
                placeholder="(11) 98765-4321"
                value={formData.phone}
                onChange={handleInputChange}
                className="bg-gray-700 border-gray-600 text-white placeholder-gray-400"
              />
            </div>
            
            <div>
              <Label htmlFor="password" className="text-white">Senha</Label>
              <Input
                id="password"
                name="password"
                type="password"
                placeholder="••••••••"
                value={formData.password}
                onChange={handleInputChange}
                className="bg-gray-700 border-gray-600 text-white placeholder-gray-400"
              />
            </div>
            
            <div>
              <Label htmlFor="confirmPassword" className="text-white">Confirmar Senha</Label>
              <Input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                placeholder="••••••••"
                value={formData.confirmPassword}
                onChange={handleInputChange}
                className="bg-gray-700 border-gray-600 text-white placeholder-gray-400"
              />
            </div>
            
            <Button type="submit" className="w-full bg-red-500 hover:bg-red-600 text-white">
              Criar Conta
            </Button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default RegisterPage
