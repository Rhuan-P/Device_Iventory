import { useAssets } from '../hooks/useAssets'
import { Package, User, Trash2, CheckCircle, AlertCircle } from 'lucide-react'

interface AssetListProps {
  searchTerm?: string
  filterCategory?: string
}

export function AssetList({ searchTerm = '', filterCategory = 'all' }: AssetListProps) {
  const { assets, loading, error, updateAsset, deleteAsset } = useAssets()

  // Filter assets based on search and category
  const filteredAssets = assets.filter(asset => {
    const matchesSearch = !searchTerm || 
      asset.model.toLowerCase().includes(searchTerm.toLowerCase()) ||
      asset.serial.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (asset.assigned_to && asset.assigned_to.toLowerCase().includes(searchTerm.toLowerCase()))
    
    const matchesCategory = filterCategory === 'all' || 
      (filterCategory === 'laptops' && asset.model.toLowerCase().includes('laptop')) ||
      (filterCategory === 'monitors' && asset.model.toLowerCase().includes('monitor')) ||
      (filterCategory === 'peripherals' && !asset.model.toLowerCase().includes('laptop') && !asset.model.toLowerCase().includes('monitor'))
    
    return matchesSearch && matchesCategory
  })

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-4">
        <div className="mb-6">
          <h2 className="text-xl font-bold text-aura-text mb-2 animate-pulse">Loading assets...</h2>
          <p className="text-aura-text-secondary">Fetching inventory information</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="bg-aura-card/50 border border-aura-border/50 rounded-lg p-3 backdrop-blur-sm animate-pulse">
              <div className="w-8 h-8 bg-aura-surface rounded-md mb-2"></div>
              <div className="h-3 bg-aura-surface rounded mb-2"></div>
              <div className="h-2 bg-aura-surface rounded w-3/4 mb-1"></div>
              <div className="h-2 bg-aura-surface rounded w-1/2"></div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  if (error && !assets.length) {
    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-4">
        <div className="bg-aura-red/10 border border-aura-red/30 rounded-lg p-4 text-center backdrop-blur-sm">
          <div className="w-12 h-12 bg-aura-red/20 rounded-full flex items-center justify-center mx-auto mb-3">
            <AlertCircle className="w-6 h-6 text-aura-red" />
          </div>
          <h3 className="text-lg font-semibold text-aura-red mb-2">Error Loading Assets</h3>
          <p className="text-aura-text-secondary text-sm max-w-md mx-auto">{error}</p>
          <button 
            onClick={() => window.location.reload()}
            className="mt-3 px-4 py-2 bg-aura-red text-white rounded-lg hover:bg-aura-red/80 transition-colors duration-300"
          >
            Try Again
          </button>
        </div>
      </div>
    )
  }

  if (filteredAssets.length === 0) {
    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-4">
        <div className="bg-aura-card/30 border border-aura-border/30 rounded-lg p-8 text-center backdrop-blur-sm">
          <div className="w-16 h-16 bg-aura-surface/50 rounded-full flex items-center justify-center mx-auto mb-4">
            <Package className="w-8 h-8 text-aura-text-secondary" />
          </div>
          <h3 className="text-xl font-bold text-aura-text mb-2">No Assets Found</h3>
          <p className="text-aura-text-secondary text-sm max-w-md mx-auto">
            Your inventory is empty. Start adding your first equipment to manage your hardware assets efficiently.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-4">
      {/* Header */}
      <div className="mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-aura-text mb-1">
              Asset Inventory
            </h2>
            <p className="text-sm text-aura-text-secondary">
              {filteredAssets.length} {filteredAssets.length === 1 ? 'equipment' : 'equipments'} registered
            </p>
          </div>
          
          {/* Quick Stats */}
          <div className="flex items-center gap-4 text-xs">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-aura-green rounded-full animate-pulse"></div>
              <span className="text-aura-text-secondary">
                {filteredAssets.filter(a => a.status === 'available').length} available
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-aura-purple rounded-full animate-pulse"></div>
              <span className="text-aura-text-secondary">
                {filteredAssets.filter(a => a.status === 'in_use').length} in use
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-aura-orange rounded-full"></div>
              <span className="text-aura-text-secondary">
                {filteredAssets.filter(a => a.status === 'maintenance').length} maintenance
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Assets Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filteredAssets.map((asset, index) => (
          <div
            key={asset.id}
            className="group bg-aura-card/60 border border-aura-border/40 rounded-xl p-4 backdrop-blur-sm hover:bg-aura-card/80 hover:border-aura-cyan/40 transition-all duration-300 hover:shadow-card-glow hover:scale-105 hover:-translate-y-1 animate-slide-up"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="space-y-4">
              {/* Header */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-base text-aura-text truncate group-hover:text-aura-cyan transition-colors duration-300">
                    {asset.model}
                  </h3>
                </div>
                <button
                  onClick={() => deleteAsset(asset.id)}
                  className="flex-shrink-0 p-2 text-aura-text-secondary/60 hover:text-aura-red transition-all duration-300 opacity-0 group-hover:opacity-100 hover:scale-110"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              
              {/* Details */}
              <div className="text-sm text-aura-text-secondary space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-aura-cyan/20 rounded-lg flex items-center justify-center">
                    <Package className="w-4 h-4 text-aura-cyan" />
                  </div>
                  <span className="font-mono text-aura-text bg-aura-surface/40 px-2 py-1 rounded">{asset.serial}</span>
                </div>
                
                {asset.assigned_to && (
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-aura-purple/20 rounded-lg flex items-center justify-center">
                      <User className="w-4 h-4 text-aura-purple" />
                    </div>
                    <span className="truncate text-aura-text bg-aura-surface/40 px-2 py-1 rounded">{asset.assigned_to}</span>
                  </div>
                )}
              </div>

              {/* Status Tags */}
              <div className="flex flex-wrap gap-2">
                <span className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium backdrop-blur-sm border transition-all duration-300 ${
                  asset.status === 'available' 
                    ? 'bg-aura-green/20 text-aura-green border-aura-green/30 shadow-neon-cyan' 
                    : asset.status === 'in_use' 
                    ? 'bg-aura-purple/20 text-aura-purple border-aura-purple/30 shadow-neon-purple' 
                    : 'bg-aura-orange/20 text-aura-orange border-aura-orange/30 shadow-neon-pink'
                }`}>
                  <div className={`w-2 h-2 rounded-full ${
                    asset.status === 'available' ? 'bg-aura-green' :
                    asset.status === 'in_use' ? 'bg-aura-purple' : 'bg-aura-orange'
                  } ${asset.status === 'in_use' ? 'animate-pulse' : ''}`}></div>
                  {asset.status === 'available' ? 'Available' :
                   asset.status === 'in_use' ? 'In Use' : 'Maintenance'}
                </span>
                
                <span className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium backdrop-blur-sm border ${
                  asset.condition === 'new' ? 'bg-aura-cyan/20 text-aura-cyan border-aura-cyan/30' :
                  asset.condition === 'used' ? 'bg-aura-yellow/20 text-aura-yellow border-aura-yellow/30' : 
                  'bg-aura-red/20 text-aura-red border-aura-red/30'
                }`}>
                  {asset.condition === 'new' ? 'New' :
                   asset.condition === 'used' ? 'Used' : 'Damaged'}
                </span>
              </div>

              {/* Controls */}
              <div className="space-y-3">
                <select
                  value={asset.status}
                  onChange={(e) => updateAsset(asset.id, { status: e.target.value as any })}
                  className="w-full text-sm bg-aura-surface/60 border border-aura-border/30 rounded-lg px-4 py-2.5 text-aura-text focus:outline-none focus:ring-2 focus:ring-aura-cyan/20 focus:border-aura-cyan/50 transition-all duration-300 backdrop-blur-sm hover:bg-aura-surface/80 appearance-none cursor-pointer"
                >
                  <option value="available" className="bg-aura-surface text-aura-text">🟢 Available</option>
                  <option value="in_use" className="bg-aura-surface text-aura-text">🔵 In Use</option>
                  <option value="maintenance" className="bg-aura-surface text-aura-text">🟠 Maintenance</option>
                </select>

                {asset.status === 'in_use' && (
                  <input
                    type="text"
                    placeholder="Assign to user..."
                    value={asset.assigned_to || ''}
                    onChange={(e) => updateAsset(asset.id, { assigned_to: e.target.value || null })}
                    className="w-full text-sm bg-aura-surface/60 border border-aura-border/30 rounded-lg px-4 py-2.5 text-aura-text placeholder-aura-text-secondary/60 focus:outline-none focus:ring-2 focus:ring-aura-cyan/20 focus:border-aura-cyan/50 transition-all duration-300 backdrop-blur-sm hover:bg-aura-surface/80"
                  />
                )}
              </div>

              {/* Timestamp */}
              <div className="flex items-center gap-2 text-xs text-aura-text-secondary/60 pt-2 border-t border-aura-border/20">
                <div className="w-2 h-2 bg-aura-cyan/40 rounded-full"></div>
                <span>Updated {new Date(asset.updated_at).toLocaleDateString()}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      {filteredAssets.length > 0 && (
        <div className="mt-8 text-center">
          <div className="inline-flex items-center gap-2 text-xs text-aura-text-secondary bg-aura-card/30 px-3 py-1.5 rounded-full backdrop-blur-sm border border-aura-border/30">
            <CheckCircle className="w-3 h-3 text-aura-green" />
            <span>
              Last updated: {new Date(Math.max(...filteredAssets.map(a => new Date(a.updated_at).getTime()))).toLocaleString()}
            </span>
          </div>
        </div>
      )}
    </div>
  )
}
