import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import BottomNavigation from './BottomNavigation'
import { 
  Edit, 
  FileText, 
  ArrowLeft, 
  Briefcase, 
  Star, 
  Eye, 
  MapPin, 
  Calendar,
  Mail,
  Phone
} from 'lucide-react'

const PerfilPage = () => {
  const navigate = useNavigate()

  const profileStats = [
    { icon: Briefcase, label: 'Aplicadas', value: '12' },
    { icon: Star, label: 'Favoritas', value: '8' },
    { icon: Eye, label: 'Visualizações', value: '145' }
  ]

  const skills = [
    'React', 'Node.js', 'TypeScript', 'Python', 'MongoDB', 
    'AWS', 'Git', 'Figma', 'UI/UX'
  ]

  return (
    <div className="min-h-screen bg-gray-900 text-white pb-20">
      {/* Header com gradiente */}
      <div className="bg-gradient-to-r from-red-500 to-pink-500 px-6 py-8 relative">
        <div className="flex items-center justify-between mb-6">
          <button 
            onClick={() => navigate('/home')}
            className="text-white hover:text-gray-200"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div className="flex items-center space-x-2">
            <Button 
              size="sm" 
              className="bg-white text-red-500 hover:bg-gray-100"
            >
              <Edit className="w-4 h-4 mr-1" />
              Editar
            </Button>
          </div>
        </div>

        {/* Foto e informações básicas */}
        <div className="flex items-center mb-6">
          <div className="w-20 h-20 bg-red-600 rounded-full flex items-center justify-center text-white text-2xl font-bold mr-4">
            JP
          </div>
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-white">João Paulo</h1>
            <p className="text-red-100 mb-1">Desenvolvedor Full Stack</p>
            <div className="flex items-center text-red-100 text-sm">
              <MapPin className="w-4 h-4 mr-1" />
              <span className="mr-4">São Paulo, Brasil</span>
              <Calendar className="w-4 h-4 mr-1" />
              <span>Membro desde 2024</span>
            </div>
          </div>
        </div>

        {/* Estatísticas */}
        <div className="grid grid-cols-3 gap-4">
          {profileStats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <div key={index} className="bg-white/10 backdrop-blur-sm rounded-lg p-3 text-center">
                <Icon className="w-6 h-6 text-white mx-auto mb-1" />
                <div className="text-xl font-bold text-white">{stat.value}</div>
                <div className="text-xs text-red-100">{stat.label}</div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Conteúdo do perfil */}
      <div className="px-6 py-6 space-y-6">
        {/* Sobre */}
        <div className="bg-gray-800 rounded-lg p-4">
          <h2 className="text-lg font-semibold text-white mb-3 flex items-center">
            <span className="w-2 h-2 bg-red-500 rounded-full mr-2"></span>
            Sobre
          </h2>
          <p className="text-gray-300 text-sm leading-relaxed">
            Desenvolvedor Full Stack apaixonado por criar experiências digitais incríveis. Com mais de 5 anos 
            de experiência em desenvolvimento web, especializado em React, Node.js e tecnologias modernas.
          </p>
        </div>

        {/* Contato */}
        <div className="bg-gray-800 rounded-lg p-4">
          <h2 className="text-lg font-semibold text-white mb-3 flex items-center">
            <span className="w-2 h-2 bg-red-500 rounded-full mr-2"></span>
            Contato
          </h2>
          <div className="space-y-2">
            <div className="flex items-center text-gray-300">
              <Mail className="w-4 h-4 mr-3 text-red-500" />
              <span className="text-sm">joao.paulo@email.com</span>
            </div>
            <div className="flex items-center text-gray-300">
              <Phone className="w-4 h-4 mr-3 text-red-500" />
              <span className="text-sm">+55 (11) 98765-4321</span>
            </div>
          </div>
        </div>

        {/* Habilidades */}
        <div className="bg-gray-800 rounded-lg p-4">
          <h2 className="text-lg font-semibold text-white mb-3 flex items-center">
            <span className="w-2 h-2 bg-red-500 rounded-full mr-2"></span>
            Habilidades
          </h2>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill, index) => (
              <Badge 
                key={index} 
                variant="secondary" 
                className="bg-red-500/20 text-red-300 border border-red-500/30"
              >
                {skill}
              </Badge>
            ))}
          </div>
        </div>

        {/* Ações */}
        <div className="space-y-3">
          <Button className="w-full bg-red-500 hover:bg-red-600 text-white">
            <FileText className="w-4 h-4 mr-2" />
            Criar/Editar Currículo
          </Button>
          
          <Button 
            onClick={() => navigate('/home')}
            variant="outline"
            className="w-full border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Voltar para Feed
          </Button>
        </div>
      </div>

      <BottomNavigation />
    </div>
  )
}

export default PerfilPage
