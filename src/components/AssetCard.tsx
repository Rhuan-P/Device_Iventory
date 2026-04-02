import { type Asset } from '../lib/supabase'

interface AssetCardProps {
  asset: Asset
  onUpdate: (id: string, updates: Partial<Asset>) => void
  onDelete: (id: string) => void
}

export function AssetCard({ asset, onUpdate, onDelete }: AssetCardProps) {
  const handleStatusChange = (newStatus: Asset['status']) => {
    onUpdate(asset.id, { status: newStatus })
  }

  const handleAssignedToChange = (value: string) => {
    onUpdate(asset.id, { assigned_to: value || null })
  }

  return (
    <div className="group relative bg-white rounded-2xl shadow-sm border border-gray-200/50 hover:shadow-xl hover:border-gray-300/50 transition-all duration-300 overflow-hidden">
      {/* Gradient overlay on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-transparent to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
      
      {/* Card Header */}
      <div className="relative z-10 p-6 pb-4">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1 min-w-0">
            <h3 className="text-lg font-semibold text-gray-900 mb-2 truncate group-hover:text-blue-600 transition-colors duration-200">
              {asset.model}
            </h3>
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                </svg>
                <span className="font-mono text-xs bg-gray-100 px-2 py-1 rounded-md">{asset.serial}</span>
              </div>
              {asset.assigned_to && (
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  <span className="truncate">{asset.assigned_to}</span>
                </div>
              )}
            </div>
          </div>
          
          <button
            onClick={() => onDelete(asset.id)}
            className="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition-all duration-200 group/delete"
            aria-label="Excluir Patrimônio"
          >
            <svg className="w-4 h-4 transition-transform duration-200 group-hover/delete:scale-110" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>

        {/* Status and Condition Badges */}
        <div className="flex flex-wrap gap-2 mb-4">
          <span className={`status-badge ${
            asset.status === 'available' ? 'status-available' :
            asset.status === 'in_use' ? 'status-in_use' : 'status-maintenance'
          }`}>
            <div className={`w-2 h-2 rounded-full ${
              asset.status === 'available' ? 'bg-green-500' :
              asset.status === 'in_use' ? 'bg-blue-500' : 'bg-orange-500'
            } ${asset.status === 'in_use' ? 'animate-pulse' : ''}`}></div>
            {asset.status === 'available' ? 'Disponível' :
             asset.status === 'in_use' ? 'Em Uso' : 'Manutenção'}
          </span>
          
          <span className={`status-badge ${
            asset.condition === 'new' ? 'condition-new' :
            asset.condition === 'used' ? 'condition-used' : 'condition-damaged'
          }`}>
            <div className={`w-2 h-2 rounded-full ${
              asset.condition === 'new' ? 'bg-gray-500' :
              asset.condition === 'used' ? 'bg-yellow-500' : 'bg-red-500'
            }`}></div>
            {asset.condition === 'new' ? 'Novo' :
             asset.condition === 'used' ? 'Usado' : 'Danificado'}
          </span>
        </div>
      </div>

      {/* Card Footer with Controls */}
      <div className="relative z-10 border-t border-gray-100 bg-gray-50/30 p-4 space-y-3">
        <div className="flex gap-2">
          <select
            value={asset.status}
            onChange={(e) => handleStatusChange(e.target.value as Asset['status'])}
            className="flex-1 px-3 py-2 text-sm bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200 cursor-pointer hover:border-gray-300"
          >
            <option value="available">🟢 Disponível</option>
            <option value="in_use">🔵 Em Uso</option>
            <option value="maintenance">🟠 Manutenção</option>
          </select>
        </div>
        
        {asset.status === 'in_use' && (
          <div className="relative">
            <input
              type="text"
              placeholder="Nome do colaborador"
              value={asset.assigned_to || ''}
              onChange={(e) => handleAssignedToChange(e.target.value)}
              className="w-full px-3 py-2 pr-10 text-sm bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200 placeholder-gray-400"
            />
            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
              <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
          </div>
        )}

        {/* Timestamp */}
        <div className="flex items-center gap-2 text-xs text-gray-500">
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>Atualizado {new Date(asset.updated_at).toLocaleDateString('pt-BR')}</span>
        </div>
      </div>

      {/* Animated border effect */}
      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-blue-500 to-transparent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
    </div>
  )
}
