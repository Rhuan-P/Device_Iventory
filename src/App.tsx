import { useState } from 'react'
import { Dashboard } from './components/Dashboard'
import { AssetForm } from './components/AssetForm'

function App() {
  const [isFormOpen, setIsFormOpen] = useState(false)

  return (
    <div className="min-h-screen bg-aura-bg bg-aura-gradient">
      <Dashboard onAddAsset={() => setIsFormOpen(true)} />
      <AssetForm 
        isOpen={isFormOpen} 
        onClose={() => setIsFormOpen(false)} 
      />
    </div>
  )
}

export default App
