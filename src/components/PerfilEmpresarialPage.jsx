import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { 
  Building, 
  Edit, 
  Save, 
  ArrowLeft, 
  MapPin, 
  Users, 
  Globe, 
  Target,
  Briefcase,
  Star,
  Eye,
  Plus,
  X
} from 'lucide-react'

const PerfilEmpresarialPage = () => {
  const [isEditing, setIsEditing] = useState(false)
  const [newBenefit, setNewBenefit] = useState('')
  const [newRequirement, setNewRequirement] = useState('')
  const navigate = useNavigate()

  const [companyData, setCompanyData] = useState({
    name: 'Tech Solutions',
    description: 'Empresa líder em soluções tecnológicas inovadoras, focada em transformação digital e desenvolvimento de software de alta qualidade.',
    sector: 'Tecnologia',
    size: '500+ funcionários',
    location: 'São Paulo, SP',
    website: 'www.techsolutions.com.br',
    founded: '2015',
    mission: 'Transformar negócios através da tecnologia, criando soluções inovadoras que impactam positivamente a sociedade.',
    vision: 'Ser reconhecida como a principal empresa de tecnologia do Brasil até 2030.',
    values: ['Inovação', 'Qualidade', 'Transparência', 'Colaboração'],
    targetAudience: {
      profile: 'Desenvolvedores júnior a sênior, designers UI/UX, analistas de dados e profissionais de tecnologia',
      experience: 'De 1 a 10+ anos de experiência',
      skills: ['React', 'Node.js', 'Python', 'AWS', 'Docker', 'Kubernetes'],
      education: 'Ensino superior em Tecnologia, Engenharia ou áreas relacionadas'
    },
    benefits: [
      'Plano de saúde e odontológico',
      'Vale refeição e alimentação',
      'Home office flexível',
      'Auxílio educação',
      'Participação nos lucros',
      'Gympass'
    ],
    requirements: [
      'Experiência com desenvolvimento web',
      'Conhecimento em metodologias ágeis',
      'Inglês intermediário',
      'Proatividade e trabalho em equipe'
    ],
    culture: 'Ambiente colaborativo e inovador, com foco no desenvolvimento profissional e pessoal dos colaboradores. Valorizamos a diversidade e a inclusão.',
    workModel: 'Híbrido - 3 dias presencial, 2 dias home office'
  })

  const stats = [
    { icon: Briefcase, label: 'Vagas Ativas', value: '12' },
    { icon: Star, label: 'Avaliação', value: '4.8' },
    { icon: Eye, label: 'Visualizações', value: '2,345' }
  ]

  const handleInputChange = (field, value) => {
    if (field.includes('.')) {
      const [parent, child] = field.split('.')
      setCompanyData(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: value
        }
      }))
    } else {
      setCompanyData(prev => ({
        ...prev,
        [field]: value
      }))
    }
  }

  const addBenefit = () => {
    if (newBenefit.trim()) {
      setCompanyData(prev => ({
        ...prev,
        benefits: [...prev.benefits, newBenefit.trim()]
      }))
      setNewBenefit('')
    }
  }

  const removeBenefit = (index) => {
    setCompanyData(prev => ({
      ...prev,
      benefits: prev.benefits.filter((_, i) => i !== index)
    }))
  }

  const addRequirement = () => {
    if (newRequirement.trim()) {
      setCompanyData(prev => ({
        ...prev,
        requirements: [...prev.requirements, newRequirement.trim()]
      }))
      setNewRequirement('')
    }
  }

  const removeRequirement = (index) => {
    setCompanyData(prev => ({
      ...prev,
      requirements: prev.requirements.filter((_, i) => i !== index)
    }))
  }

  const handleSave = () => {
    setIsEditing(false)
    // Aqui você salvaria os dados no backend
    console.log('Dados salvos:', companyData)
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white pb-20">
      {/* Header com gradiente */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-8 relative">
        <div className="flex items-center justify-between mb-6">
          <button 
            onClick={() => navigate('/')}
            className="text-white hover:text-gray-200"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div className="flex items-center space-x-2">
            {isEditing ? (
              <Button 
                onClick={handleSave}
                size="sm" 
                className="bg-green-500 hover:bg-green-600 text-white"
              >
                <Save className="w-4 h-4 mr-1" />
                Salvar
              </Button>
            ) : (
              <Button 
                onClick={() => setIsEditing(true)}
                size="sm" 
                className="bg-white text-blue-600 hover:bg-gray-100"
              >
                <Edit className="w-4 h-4 mr-1" />
                Editar
              </Button>
            )}
          </div>
        </div>

        {/* Logo e informações básicas */}
        <div className="flex items-center mb-6">
          <div className="w-20 h-20 bg-blue-700 rounded-lg flex items-center justify-center text-white text-2xl font-bold mr-4">
            <Building className="w-10 h-10" />
          </div>
          <div className="flex-1">
            {isEditing ? (
              <Input
                value={companyData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                className="text-2xl font-bold bg-white/10 border-white/20 text-white mb-2"
              />
            ) : (
              <h1 className="text-2xl font-bold text-white">{companyData.name}</h1>
            )}
            <p className="text-blue-100 mb-1">{companyData.sector}</p>
            <div className="flex items-center text-blue-100 text-sm flex-wrap gap-4">
              <div className="flex items-center">
                <MapPin className="w-4 h-4 mr-1" />
                <span>{companyData.location}</span>
              </div>
              <div className="flex items-center">
                <Users className="w-4 h-4 mr-1" />
                <span>{companyData.size}</span>
              </div>
              <div className="flex items-center">
                <Globe className="w-4 h-4 mr-1" />
                <span>{companyData.website}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Estatísticas */}
        <div className="grid grid-cols-3 gap-4">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <div key={index} className="bg-white/10 backdrop-blur-sm rounded-lg p-3 text-center">
                <Icon className="w-6 h-6 text-white mx-auto mb-1" />
                <div className="text-xl font-bold text-white">{stat.value}</div>
                <div className="text-xs text-blue-100">{stat.label}</div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Conteúdo do perfil */}
      <div className="px-6 py-6 space-y-6">
        {/* Sobre a Empresa */}
        <div className="bg-gray-800 rounded-lg p-4">
          <h2 className="text-lg font-semibold text-white mb-3 flex items-center">
            <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
            Sobre a Empresa
          </h2>
          {isEditing ? (
            <Textarea
              value={companyData.description}
              onChange={(e) => handleInputChange('description', e.target.value)}
              className="bg-gray-700 border-gray-600 text-white"
              rows={4}
            />
          ) : (
            <p className="text-gray-300 text-sm leading-relaxed">
              {companyData.description}
            </p>
          )}
        </div>

        {/* Missão, Visão e Valores */}
        <div className="bg-gray-800 rounded-lg p-4">
          <h2 className="text-lg font-semibold text-white mb-3 flex items-center">
            <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
            Missão, Visão e Valores
          </h2>
          <div className="space-y-4">
            <div>
              <h3 className="font-medium text-blue-400 mb-1">Missão</h3>
              {isEditing ? (
                <Textarea
                  value={companyData.mission}
                  onChange={(e) => handleInputChange('mission', e.target.value)}
                  className="bg-gray-700 border-gray-600 text-white"
                  rows={2}
                />
              ) : (
                <p className="text-gray-300 text-sm">{companyData.mission}</p>
              )}
            </div>
            <div>
              <h3 className="font-medium text-blue-400 mb-1">Visão</h3>
              {isEditing ? (
                <Textarea
                  value={companyData.vision}
                  onChange={(e) => handleInputChange('vision', e.target.value)}
                  className="bg-gray-700 border-gray-600 text-white"
                  rows={2}
                />
              ) : (
                <p className="text-gray-300 text-sm">{companyData.vision}</p>
              )}
            </div>
            <div>
              <h3 className="font-medium text-blue-400 mb-2">Valores</h3>
              <div className="flex flex-wrap gap-2">
                {companyData.values.map((value, index) => (
                  <Badge 
                    key={index} 
                    variant="secondary" 
                    className="bg-blue-500/20 text-blue-300 border border-blue-500/30"
                  >
                    {value}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Público-Alvo */}
        <div className="bg-gray-800 rounded-lg p-4">
          <h2 className="text-lg font-semibold text-white mb-3 flex items-center">
            <Target className="w-5 h-5 text-blue-500 mr-2" />
            Público-Alvo
          </h2>
          <div className="space-y-4">
            <div>
              <h3 className="font-medium text-blue-400 mb-1">Perfil Desejado</h3>
              {isEditing ? (
                <Textarea
                  value={companyData.targetAudience.profile}
                  onChange={(e) => handleInputChange('targetAudience.profile', e.target.value)}
                  className="bg-gray-700 border-gray-600 text-white"
                  rows={2}
                />
              ) : (
                <p className="text-gray-300 text-sm">{companyData.targetAudience.profile}</p>
              )}
            </div>
            <div>
              <h3 className="font-medium text-blue-400 mb-1">Experiência</h3>
              {isEditing ? (
                <Input
                  value={companyData.targetAudience.experience}
                  onChange={(e) => handleInputChange('targetAudience.experience', e.target.value)}
                  className="bg-gray-700 border-gray-600 text-white"
                />
              ) : (
                <p className="text-gray-300 text-sm">{companyData.targetAudience.experience}</p>
              )}
            </div>
            <div>
              <h3 className="font-medium text-blue-400 mb-2">Habilidades Técnicas</h3>
              <div className="flex flex-wrap gap-2">
                {companyData.targetAudience.skills.map((skill, index) => (
                  <Badge 
                    key={index} 
                    variant="secondary" 
                    className="bg-gray-700 text-gray-300"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
            <div>
              <h3 className="font-medium text-blue-400 mb-1">Formação</h3>
              {isEditing ? (
                <Input
                  value={companyData.targetAudience.education}
                  onChange={(e) => handleInputChange('targetAudience.education', e.target.value)}
                  className="bg-gray-700 border-gray-600 text-white"
                />
              ) : (
                <p className="text-gray-300 text-sm">{companyData.targetAudience.education}</p>
              )}
            </div>
          </div>
        </div>

        {/* Benefícios */}
        <div className="bg-gray-800 rounded-lg p-4">
          <h2 className="text-lg font-semibold text-white mb-3 flex items-center">
            <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
            Benefícios
          </h2>
          <div className="space-y-2 mb-4">
            {companyData.benefits.map((benefit, index) => (
              <div key={index} className="flex items-center justify-between bg-gray-700 rounded p-2">
                <span className="text-gray-300 text-sm">{benefit}</span>
                {isEditing && (
                  <button
                    onClick={() => removeBenefit(index)}
                    className="text-red-400 hover:text-red-300"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            ))}
          </div>
          {isEditing && (
            <div className="flex gap-2">
              <Input
                value={newBenefit}
                onChange={(e) => setNewBenefit(e.target.value)}
                placeholder="Adicionar novo benefício"
                className="bg-gray-700 border-gray-600 text-white"
              />
              <Button onClick={addBenefit} size="sm" className="bg-green-500 hover:bg-green-600">
                <Plus className="w-4 h-4" />
              </Button>
            </div>
          )}
        </div>

        {/* Requisitos */}
        <div className="bg-gray-800 rounded-lg p-4">
          <h2 className="text-lg font-semibold text-white mb-3 flex items-center">
            <span className="w-2 h-2 bg-orange-500 rounded-full mr-2"></span>
            Requisitos Gerais
          </h2>
          <div className="space-y-2 mb-4">
            {companyData.requirements.map((requirement, index) => (
              <div key={index} className="flex items-center justify-between bg-gray-700 rounded p-2">
                <span className="text-gray-300 text-sm">{requirement}</span>
                {isEditing && (
                  <button
                    onClick={() => removeRequirement(index)}
                    className="text-red-400 hover:text-red-300"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            ))}
          </div>
          {isEditing && (
            <div className="flex gap-2">
              <Input
                value={newRequirement}
                onChange={(e) => setNewRequirement(e.target.value)}
                placeholder="Adicionar novo requisito"
                className="bg-gray-700 border-gray-600 text-white"
              />
              <Button onClick={addRequirement} size="sm" className="bg-orange-500 hover:bg-orange-600">
                <Plus className="w-4 h-4" />
              </Button>
            </div>
          )}
        </div>

        {/* Cultura e Ambiente */}
        <div className="bg-gray-800 rounded-lg p-4">
          <h2 className="text-lg font-semibold text-white mb-3 flex items-center">
            <span className="w-2 h-2 bg-purple-500 rounded-full mr-2"></span>
            Cultura e Ambiente de Trabalho
          </h2>
          {isEditing ? (
            <div className="space-y-4">
              <div>
                <Label className="text-white">Cultura da Empresa</Label>
                <Textarea
                  value={companyData.culture}
                  onChange={(e) => handleInputChange('culture', e.target.value)}
                  className="bg-gray-700 border-gray-600 text-white"
                  rows={3}
                />
              </div>
              <div>
                <Label className="text-white">Modelo de Trabalho</Label>
                <Input
                  value={companyData.workModel}
                  onChange={(e) => handleInputChange('workModel', e.target.value)}
                  className="bg-gray-700 border-gray-600 text-white"
                />
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <p className="text-gray-300 text-sm leading-relaxed">
                {companyData.culture}
              </p>
              <div className="bg-gray-700 rounded p-3">
                <h3 className="font-medium text-purple-400 mb-1">Modelo de Trabalho</h3>
                <p className="text-gray-300 text-sm">{companyData.workModel}</p>
              </div>
            </div>
          )}
        </div>

        {/* Ações */}
        <div className="space-y-3">
          <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
            <Briefcase className="w-4 h-4 mr-2" />
            Gerenciar Vagas
          </Button>
          
          <Button 
            onClick={() => navigate('/')}
            variant="outline"
            className="w-full border-gray-600 text-gray-300 hover:bg-gray-700"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Voltar ao Login
          </Button>
        </div>
      </div>
    </div>
  )
}

export default PerfilEmpresarialPage
