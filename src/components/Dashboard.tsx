import { useState } from 'react'
import { useAssets } from '../hooks/useAssets'
import { AssetList } from './AssetList'
import { AssetForm } from './AssetForm'
import { Package, Search, Monitor, Mouse, CheckCircle, Users, Wrench, Plus } from 'lucide-react'

interface DashboardProps {
  onAddAsset: () => void
}

export function Dashboard({ onAddAsset }: DashboardProps) {
  const { metrics, loading, isDemo } = useAssets()
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterCategory, setFilterCategory] = useState('all')

  const handleAddAsset = () => {
    onAddAsset()
    setIsFormOpen(true)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-aura-bg">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-aura-text mb-2 animate-pulse">Loading...</h2>
            <p className="text-aura-text-secondary">Fetching inventory information</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="bg-aura-card border border-aura-border rounded-lg p-3 animate-pulse">
                <div className="w-8 h-8 bg-aura-surface rounded-md mb-2"></div>
                <div className="h-4 bg-aura-surface rounded mb-1"></div>
                <div className="h-3 bg-aura-surface rounded w-3/4"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-aura-bg bg-aura-gradient">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        {/* Header */}
        <header className="mb-6 animate-fade-in">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
            <div className="space-y-1">
              <h1 className="text-2xl font-bold bg-gradient-to-r from-aura-cyan via-aura-purple to-aura-pink bg-clip-text text-transparent animate-neon-pulse">
                Device Inventory
              </h1>
              <p className="text-xs text-aura-text-secondary">
                Hardware asset management system
              </p>
            </div>
            <button
              onClick={handleAddAsset}
              className="group relative inline-flex items-center gap-2 px-3 py-1.5 bg-gradient-to-r from-aura-cyan to-aura-purple text-white text-xs font-medium rounded hover:from-aura-purple hover:to-aura-pink transition-all duration-300 transform hover:scale-105 shadow-neon-cyan hover:shadow-neon-purple"
            >
              <Plus className="w-3 h-3 group-hover:rotate-90 transition-transform duration-300" />
              <span>New Asset</span>
            </button>
          </div>
        </header>

        {/* Notifications */}
        {isDemo && (
          <div className="bg-aura-surface/50 border border-aura-cyan/30 rounded-lg p-3 mb-4 backdrop-blur-sm animate-slide-up">
            <div className="flex items-start gap-2">
              <div className="flex-shrink-0 w-6 h-6 bg-aura-cyan/20 rounded-full flex items-center justify-center">
                <Search className="w-3 h-3 text-aura-cyan" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-aura-cyan text-xs mb-1">Demo Mode</h3>
                <p className="text-aura-text-secondary text-xs">
                  Using sample data. Configure Supabase credentials for real data.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Search and Filter Bar */}
        <div className="bg-aura-card/60 border border-aura-border/40 rounded-xl p-4 mb-6 backdrop-blur-sm animate-slide-up" style={{ animationDelay: '0.1s' }}>
          <div className="flex flex-col lg:flex-row gap-3">
            {/* Search Input */}
            <div className="flex-1 relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="w-4 h-4 text-aura-text-secondary" />
              </div>
              <input
                type="text"
                placeholder="Search assets by model, serial, or user..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-aura-surface/60 border border-aura-border/30 rounded-xl text-sm text-aura-text placeholder-aura-text-secondary/60 focus:outline-none focus:ring-2 focus:ring-aura-cyan/20 focus:border-aura-cyan/50 transition-all duration-300 backdrop-blur-sm hover:bg-aura-surface/80"
              />
            </div>
            
            {/* Category Filter */}
            <div className="flex gap-2">
              <button
                onClick={() => setFilterCategory('all')}
                className={`px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-300 transform hover:scale-105 ${
                  filterCategory === 'all' 
                    ? 'bg-gradient-to-r from-aura-cyan to-aura-purple text-white shadow-neon-cyan' 
                    : 'bg-aura-surface/60 text-aura-text-secondary border border-aura-border/30 hover:bg-aura-surface/80 hover:text-aura-text hover:border-aura-cyan/30'
                }`}
              >
                All
              </button>
              <button
                onClick={() => setFilterCategory('laptops')}
                className={`p-2.5 rounded-lg text-sm font-medium transition-all duration-300 transform hover:scale-105 ${
                  filterCategory === 'laptops' 
                    ? 'bg-gradient-to-r from-aura-cyan to-aura-purple text-white shadow-neon-cyan' 
                    : 'bg-aura-surface/60 text-aura-text-secondary border border-aura-border/30 hover:bg-aura-surface/80 hover:text-aura-text hover:border-aura-cyan/30'
                }`}
              >
                <Package className="w-4 h-4" />
              </button>
              <button
                onClick={() => setFilterCategory('monitors')}
                className={`p-2.5 rounded-lg text-sm font-medium transition-all duration-300 transform hover:scale-105 ${
                  filterCategory === 'monitors' 
                    ? 'bg-gradient-to-r from-aura-cyan to-aura-purple text-white shadow-neon-cyan' 
                    : 'bg-aura-surface/60 text-aura-text-secondary border border-aura-border/30 hover:bg-aura-surface/80 hover:text-aura-text hover:border-aura-cyan/30'
                }`}
              >
                <Monitor className="w-4 h-4" />
              </button>
              <button
                onClick={() => setFilterCategory('peripherals')}
                className={`p-2.5 rounded-lg text-sm font-medium transition-all duration-300 transform hover:scale-105 ${
                  filterCategory === 'peripherals' 
                    ? 'bg-gradient-to-r from-aura-cyan to-aura-purple text-white shadow-neon-cyan' 
                    : 'bg-aura-surface/60 text-aura-text-secondary border border-aura-border/30 hover:bg-aura-surface/80 hover:text-aura-text hover:border-aura-cyan/30'
                }`}
              >
                <Mouse className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Metrics Grid */}
        <section className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
          <div className="bg-aura-card/60 border border-aura-border/40 rounded-xl p-4 backdrop-blur-sm hover:bg-aura-card/80 transition-all duration-300 hover:shadow-card-glow hover:scale-105 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 bg-gradient-to-br from-aura-cyan to-aura-purple rounded-xl flex items-center justify-center shadow-neon-cyan">
                <Package className="w-5 h-5 text-white" />
              </div>
              <div className="text-xl font-bold text-aura-text">
                {metrics.total}
              </div>
            </div>
            <p className="text-sm font-medium text-aura-text-secondary">Total Assets</p>
            <div className="mt-2 flex items-center gap-2">
              <div className="w-2 h-2 bg-aura-cyan rounded-full animate-pulse"></div>
              <span className="text-xs text-aura-text-secondary/80">100% inventory</span>
            </div>
          </div>

          <div className="bg-aura-card/60 border border-aura-border/40 rounded-xl p-4 backdrop-blur-sm hover:bg-aura-card/80 transition-all duration-300 hover:shadow-card-glow hover:scale-105 animate-slide-up" style={{ animationDelay: '0.3s' }}>
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 bg-gradient-to-br from-aura-green to-aura-cyan rounded-xl flex items-center justify-center shadow-neon-cyan">
                <CheckCircle className="w-5 h-5 text-white" />
              </div>
              <div className="text-xl font-bold text-aura-green">
                {metrics.available}
              </div>
            </div>
            <p className="text-sm font-medium text-aura-text-secondary">Available</p>
            <div className="mt-2 flex items-center gap-2">
              <div className="w-2 h-2 bg-aura-green rounded-full"></div>
              <span className="text-xs text-aura-text-secondary/80">
                {metrics.total > 0 ? Math.round((metrics.available / metrics.total) * 100) : 0}% total
              </span>
            </div>
          </div>

          <div className="bg-aura-card/60 border border-aura-border/40 rounded-xl p-4 backdrop-blur-sm hover:bg-aura-card/80 transition-all duration-300 hover:shadow-card-glow hover:scale-105 animate-slide-up" style={{ animationDelay: '0.4s' }}>
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 bg-gradient-to-br from-aura-purple to-aura-pink rounded-xl flex items-center justify-center shadow-neon-purple">
                <Users className="w-5 h-5 text-white" />
              </div>
              <div className="text-xl font-bold text-aura-purple">
                {metrics.inUse}
              </div>
            </div>
            <p className="text-sm font-medium text-aura-text-secondary">In Use</p>
            <div className="mt-2 flex items-center gap-2">
              <div className="w-2 h-2 bg-aura-purple rounded-full animate-pulse"></div>
              <span className="text-xs text-aura-text-secondary/80">
                {metrics.total > 0 ? Math.round((metrics.inUse / metrics.total) * 100) : 0}% total
              </span>
            </div>
          </div>

          <div className="bg-aura-card/60 border border-aura-border/40 rounded-xl p-4 backdrop-blur-sm hover:bg-aura-card/80 transition-all duration-300 hover:shadow-card-glow hover:scale-105 animate-slide-up" style={{ animationDelay: '0.5s' }}>
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 bg-gradient-to-br from-aura-orange to-aura-red rounded-xl flex items-center justify-center shadow-neon-pink">
                <Wrench className="w-5 h-5 text-white" />
              </div>
              <div className="text-xl font-bold text-aura-orange">
                {metrics.maintenance}
              </div>
            </div>
            <p className="text-sm font-medium text-aura-text-secondary">Maintenance</p>
            <div className="mt-2 flex items-center gap-2">
              <div className="w-2 h-2 bg-aura-orange rounded-full"></div>
              <span className="text-xs text-aura-text-secondary/80">
                {metrics.total > 0 ? Math.round((metrics.maintenance / metrics.total) * 100) : 0}% total
              </span>
            </div>
          </div>
        </section>

        {/* Asset List */}
        <AssetList searchTerm={searchTerm} filterCategory={filterCategory} />

        {/* Asset Form Modal */}
        <AssetForm 
          isOpen={isFormOpen} 
          onClose={() => setIsFormOpen(false)} 
        />
      </div>
    </div>
  )
}
