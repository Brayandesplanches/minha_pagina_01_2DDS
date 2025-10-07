import { useState } from 'react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import BottomNavigation from './BottomNavigation'
import { MapPin, Clock, DollarSign, Bookmark, BookmarkCheck } from 'lucide-react'

const VagasPage = () => {
  const [savedJobs, setSavedJobs] = useState(new Set())

  const jobs = [
    {
      id: 1,
      title: 'Desenvolvimento Mobile',
      company: 'Tech Solutions',
      description: 'Buscamos desenvolvedor mobile com experiência em React Native para projeto inovador',
      location: 'São Paulo, SP',
      type: 'CLT',
      salary: 'R$ 12.000 - R$ 18.000',
      tags: ['React Native', 'Mobile', 'Remote'],
      avatar: 'TS',
      color: 'bg-red-500'
    },
    {
      id: 2,
      title: 'Designer UI/UX',
      company: 'Creative Studio',
      description: 'Profissional criativo para desenvolver interfaces modernas e intuitivas',
      location: 'Remoto',
      type: 'PJ',
      salary: 'R$ 8.000 - R$ 12.000',
      tags: ['Figma', 'Design', 'UX'],
      avatar: 'CS',
      color: 'bg-blue-500'
    },
    {
      id: 3,
      title: 'Desenvolvedor Full Stack',
      company: 'StartUp Inc',
      description: 'Desenvolvedor versátil para trabalhar com tecnologias front e backend',
      location: 'Florianópolis, SC',
      type: 'CLT',
      salary: 'R$ 10.000 - R$ 15.000',
      tags: ['React', 'Node.js', 'MongoDB'],
      avatar: 'SI',
      color: 'bg-green-500'
    },
    {
      id: 4,
      title: 'Analista de Dados',
      company: 'Global Corp',
      description: 'Profissional para análise de dados e criação de dashboards',
      location: 'São Paulo, SP',
      type: 'CLT',
      salary: 'R$ 8.000 - R$ 12.000',
      tags: ['Python', 'SQL', 'Power BI'],
      avatar: 'GC',
      color: 'bg-purple-500'
    },
    {
      id: 5,
      title: 'DevOps Engineer',
      company: 'Tech Solutions',
      description: 'Especialista em infraestrutura e automação de processos',
      location: 'Remoto',
      type: 'PJ',
      salary: 'R$ 15.000 - R$ 20.000',
      tags: ['AWS', 'Docker', 'Kubernetes'],
      avatar: 'TS',
      color: 'bg-orange-500'
    }
  ]

  const toggleSaveJob = (jobId) => {
    const newSavedJobs = new Set(savedJobs)
    if (newSavedJobs.has(jobId)) {
      newSavedJobs.delete(jobId)
    } else {
      newSavedJobs.add(jobId)
    }
    setSavedJobs(newSavedJobs)
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white pb-20">
      {/* Header */}
      <div className="bg-gray-800 px-6 py-6 border-b border-gray-700">
        <div className="flex items-center justify-between mb-4">
          <div className="w-10 h-10 bg-red-500 rounded-full flex items-center justify-center">
            <span className="text-white font-bold">JP</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-6 h-6 bg-green-500 rounded"></div>
            <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
              <span className="text-white text-xs">2</span>
            </div>
          </div>
        </div>
        
        <h1 className="text-2xl font-bold text-red-500 mb-2">Vagas Disponíveis</h1>
        <p className="text-gray-400">{jobs.length} vagas encontradas</p>
      </div>

      {/* Lista de Vagas */}
      <div className="px-6 py-6 space-y-4">
        {jobs.map((job) => (
          <div key={job.id} className="bg-gray-800 rounded-lg p-4 relative">
            {/* Botão de salvar */}
            <button
              onClick={() => toggleSaveJob(job.id)}
              className="absolute top-4 right-4 p-2 rounded-lg hover:bg-gray-700 transition-colors"
            >
              {savedJobs.has(job.id) ? (
                <BookmarkCheck className="w-5 h-5 text-yellow-500" />
              ) : (
                <Bookmark className="w-5 h-5 text-gray-400" />
              )}
            </button>

            <div className="flex items-start mb-3 pr-12">
              <div className={`w-12 h-12 ${job.color} rounded-lg flex items-center justify-center text-white font-bold mr-3`}>
                {job.avatar}
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-white mb-1">{job.title}</h3>
                <p className="text-gray-400 text-sm">{job.company}</p>
              </div>
            </div>
            
            <p className="text-gray-300 text-sm mb-4">{job.description}</p>
            
            <div className="flex items-center text-sm text-gray-400 mb-4 flex-wrap gap-4">
              <div className="flex items-center">
                <MapPin className="w-4 h-4 mr-1" />
                <span>{job.location}</span>
              </div>
              <div className="flex items-center">
                <Clock className="w-4 h-4 mr-1" />
                <span>{job.type}</span>
              </div>
              <div className="flex items-center">
                <DollarSign className="w-4 h-4 mr-1" />
                <span>{job.salary}</span>
              </div>
            </div>
            
            <div className="flex flex-wrap gap-2 mb-4">
              {job.tags.map((tag, index) => (
                <Badge key={index} variant="secondary" className="bg-gray-700 text-gray-300">
                  {tag}
                </Badge>
              ))}
            </div>

            <Button className="w-full bg-red-500 hover:bg-red-600 text-white">
              Ver Detalhes
            </Button>
          </div>
        ))}
      </div>

      <BottomNavigation />
    </div>
  )
}

export default VagasPage
