import { useNavigate, useLocation } from 'react-router-dom'
import { Home, Briefcase, Building, User, Plus } from 'lucide-react'

const BottomNavigation = () => {
  const navigate = useNavigate()
  const location = useLocation()

  const navItems = [
    { path: '/home', icon: Home, label: 'Início' },
    { path: '/vagas', icon: Briefcase, label: 'Vagas' },
    { path: '/criar', icon: Plus, label: 'Criar' },
    { path: '/empresas', icon: Building, label: 'Empresas' },
    { path: '/perfil', icon: User, label: 'Perfil' }
  ]

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-gray-800 border-t border-gray-700">
      <div className="flex justify-around items-center py-2">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = location.pathname === item.path
          
          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`flex flex-col items-center py-2 px-3 rounded-lg transition-colors ${
                isActive 
                  ? 'text-red-500 bg-gray-700' 
                  : 'text-gray-400 hover:text-white hover:bg-gray-700'
              }`}
            >
              <Icon className="w-5 h-5 mb-1" />
              <span className="text-xs">{item.label}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default BottomNavigation
