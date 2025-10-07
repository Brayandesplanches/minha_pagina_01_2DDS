import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import BottomNavigation from './BottomNavigation'
import { Search, MapPin, Users, Star, Briefcase, ArrowLeft } from 'lucide-react'

const EmpresasPage = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [activeFilter, setActiveFilter] = useState('Todas')
  const navigate = useNavigate()

  const filters = ['Todas', 'Tecnologia', 'Startups', 'Empresas']

  const companies = [
    {
      id: 1,
      name: 'Tech Solutions',
      description: 'Empresa líder em soluções tecnológicas inovadoras',
      location: 'São Paulo, SP',
      employees: '500+ funcionários',
      rating: 4.8,
      openJobs: 12,
      avatar: 'TS',
      color: 'bg-red-500',
      featured: true
    },
    {
      id: 2,
      name: 'Creative Studio',
      description: 'Studio criativo focado em design e experiência do usuário',
      location: 'Rio de Janeiro, RJ',
      employees: '50-100 funcionários',
      rating: 4.6,
      openJobs: 5,
      avatar: 'CS',
      color: 'bg-blue-500',
      featured: false
    },
    {
      id: 3,
      name: 'StartUp Inc',
      description: 'Startup em crescimento acelerado no setor de fintech',
      location: 'Florianópolis, SC',
      employees: '20-50 funcionários',
      rating: 4.9,
      openJobs: 8,
      avatar: 'SI',
      color: 'bg-green-500',
      featured: true
    },
    {
      id: 4,
      name: 'Global Corp',
      description: 'Corporação multinacional com presença global',
      location: 'São Paulo, SP',
      employees: '1000+ funcionários',
      rating: 4.5,
      openJobs: 25,
      avatar: 'GC',
      color: 'bg-purple-500',
      featured: false
    }
  ]

  const filteredCompanies = companies.filter(company => 
    company.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    company.description.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="min-h-screen bg-gray-900 text-white pb-20">
      {/* Header com busca */}
      <div className="bg-gray-800 px-6 py-6 border-b border-gray-700">
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <Input
            type="text"
            placeholder="Buscar empresas..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 bg-gray-700 border-gray-600 text-white placeholder-gray-400"
          />
        </div>

        {/* Filtros */}
        <div className="flex gap-2 overflow-x-auto pb-2">
          {filters.map((filter) => (
            <Button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              variant={activeFilter === filter ? "default" : "outline"}
              size="sm"
              className={`whitespace-nowrap ${
                activeFilter === filter 
                  ? 'bg-red-500 text-white' 
                  : 'border-gray-600 text-gray-300 hover:bg-gray-700'
              }`}
            >
              {filter}
            </Button>
          ))}
        </div>
      </div>

      {/* Lista de Empresas */}
      <div className="px-6 py-6 space-y-4">
        {filteredCompanies.map((company) => (
          <div key={company.id} className="bg-gray-800 rounded-lg p-4">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center flex-1">
                <div className={`w-12 h-12 ${company.color} rounded-lg flex items-center justify-center text-white font-bold mr-3`}>
                  {company.avatar}
                </div>
                <div className="flex-1">
                  <div className="flex items-center">
                    <h3 className="font-semibold text-white mr-2">{company.name}</h3>
                    {company.featured && (
                      <Badge className="bg-yellow-500 text-black text-xs">
                        ⭐ Destaque
                      </Badge>
                    )}
                  </div>
                  <p className="text-gray-400 text-sm">{company.description}</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center text-sm text-gray-400 mb-4 flex-wrap gap-4">
              <div className="flex items-center">
                <MapPin className="w-4 h-4 mr-1" />
                <span>{company.location}</span>
              </div>
              <div className="flex items-center">
                <Users className="w-4 h-4 mr-1" />
                <span>{company.employees}</span>
              </div>
              <div className="flex items-center">
                <Star className="w-4 h-4 mr-1 text-yellow-500" />
                <span>{company.rating}</span>
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center text-red-500">
                <Briefcase className="w-4 h-4 mr-1" />
                <span className="text-sm font-medium">{company.openJobs} vagas abertas</span>
              </div>
              <Button 
                size="sm" 
                className="bg-red-500 hover:bg-red-600 text-white"
              >
                Ver Vagas
              </Button>
            </div>
          </div>
        ))}
      </div>

      {/* Botão Voltar */}
      <div className="px-6 pb-6">
        <Button 
          onClick={() => navigate('/vagas')}
          variant="outline"
          className="w-full border-green-500 text-green-500 hover:bg-green-500 hover:text-white"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Voltar para Vagas
        </Button>
      </div>

      <BottomNavigation />
    </div>
  )
}

export default EmpresasPage
