import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import BottomNavigation from './BottomNavigation'
import { Briefcase, Building, Users, TrendingUp, Star, MapPin, Clock, DollarSign } from 'lucide-react'

const HomePage = () => {
  const navigate = useNavigate()

  const stats = [
    { icon: Briefcase, label: 'Vagas Ativas', value: '1,234' },
    { icon: Building, label: 'Empresas', value: '456' },
    { icon: Users, label: 'Candidatos', value: '12,345' },
    { icon: TrendingUp, label: 'Contratações', value: '789' }
  ]

  const featuredJobs = [
    {
      id: 1,
      title: 'Desenvolvedor Full Stack Sênior',
      company: 'Tech Solutions',
      location: 'São Paulo, SP',
      type: 'CLT',
      salary: 'R$ 12.000 - R$ 18.000',
      tags: ['React', 'Node.js', 'AWS'],
      avatar: 'TS'
    },
    {
      id: 2,
      title: 'Designer UI/UX',
      company: 'Creative Studio',
      location: 'Remoto',
      type: 'PJ',
      salary: 'R$ 8.000 - R$ 12.000',
      tags: ['Figma', 'Design Systems', 'UX Research'],
      avatar: 'CS'
    },
    {
      id: 3,
      title: 'Engenheiro de Dados',
      company: 'Data Corp',
      location: 'Rio de Janeiro, RJ',
      type: 'CLT',
      salary: 'R$ 15.000 - R$ 22.000',
      tags: ['Python', 'SQL', 'Power BI'],
      avatar: 'DC'
    }
  ]

  return (
    <div className="min-h-screen bg-gray-900 text-white pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-red-500 to-pink-500 px-6 py-8">
        <h1 className="text-2xl font-bold mb-2">Conectando Talentos e Oportunidades</h1>
        <p className="text-red-100 mb-6">
          Encontre as melhores oportunidades de trabalho ou os talentos ideais para sua empresa.
        </p>
        
        <div className="flex gap-3">
          <Button 
            onClick={() => navigate('/vagas')}
            className="bg-white text-red-500 hover:bg-gray-100"
          >
            Ver Vagas
          </Button>
          <Button 
            onClick={() => navigate('/empresas')}
            variant="outline" 
            className="border-white text-white hover:bg-white hover:text-red-500"
          >
            Empresas Parceiras
          </Button>
        </div>
      </div>

      {/* Estatísticas */}
      <div className="px-6 py-6">
        <div className="grid grid-cols-2 gap-4">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <div key={index} className="bg-gray-800 rounded-lg p-4 text-center">
                <Icon className="w-8 h-8 text-red-500 mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">{stat.value}</div>
                <div className="text-sm text-gray-400">{stat.label}</div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Vagas em Destaque */}
      <div className="px-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold flex items-center">
            <Star className="w-5 h-5 text-yellow-500 mr-2" />
            Vagas em Destaque
          </h2>
          <Button 
            onClick={() => navigate('/vagas')}
            variant="outline" 
            size="sm"
            className="border-red-500 text-red-500 hover:bg-red-500 hover:text-white"
          >
            Ver todas
          </Button>
        </div>

        <div className="space-y-4">
          {featuredJobs.map((job) => (
            <div key={job.id} className="bg-gray-800 rounded-lg p-4">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-red-500 rounded-lg flex items-center justify-center text-white font-bold mr-3">
                    {job.avatar}
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">{job.title}</h3>
                    <p className="text-gray-400 text-sm">{job.company}</p>
                  </div>
                </div>
                <Button size="sm" className="bg-red-500 hover:bg-red-600">
                  →
                </Button>
              </div>
              
              <div className="flex items-center text-sm text-gray-400 mb-3">
                <MapPin className="w-4 h-4 mr-1" />
                <span className="mr-4">{job.location}</span>
                <Clock className="w-4 h-4 mr-1" />
                <span className="mr-4">{job.type}</span>
                <DollarSign className="w-4 h-4 mr-1" />
                <span>{job.salary}</span>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {job.tags.map((tag, index) => (
                  <Badge key={index} variant="secondary" className="bg-gray-700 text-gray-300">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <BottomNavigation />
    </div>
  )
}

export default HomePage
