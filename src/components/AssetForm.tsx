import { useState, useRef, useEffect } from 'react'
import { useAssets } from '../hooks/useAssets'
import { type Asset } from '../lib/supabase'

interface AssetFormProps {
  isOpen: boolean
  onClose: () => void
}

export function AssetForm({ isOpen, onClose }: AssetFormProps) {
  const { addAsset } = useAssets()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  
  const modelInputRef = useRef<HTMLInputElement>(null)
  
  const [formData, setFormData] = useState({
    model: '',
    serial: '',
    status: 'available' as Asset['status'],
    condition: 'new' as Asset['condition'],
    assigned_to: ''
  })

  useEffect(() => {
    if (isOpen && modelInputRef.current) {
      modelInputRef.current.focus()
    }
  }, [isOpen])

  useEffect(() => {
    if (isOpen) {
      // Reset form when opening
      setFormData({
        model: '',
        serial: '',
        status: 'available',
        condition: 'new',
        assigned_to: ''
      })
      setError(null)
    }
  }, [isOpen])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      await addAsset({
        model: formData.model.trim(),
        serial: formData.serial.trim(),
        status: formData.status,
        condition: formData.condition,
        assigned_to: formData.assigned_to.trim() || null
      })
      
      onClose()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add asset')
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  if (!isOpen) return null

  return (
    <div className="modal-overlay" onClick={(e) => {
      if (e.target === e.currentTarget) onClose()
    }}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="relative">
          {/* Header */}
          <div className="flex items-center justify-between p-6 pb-4 border-b border-gray-100">
            <div>
              <h2 className="text-xl font-semibold text-gray-900">Cadastrar Novo Ativo</h2>
              <p className="text-sm text-gray-600 mt-1">Adicione um novo equipamento ao inventário</p>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-all duration-200"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-6 space-y-5">
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-4">
                <div className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  <p className="text-red-800 text-sm">{error}</p>
                </div>
              </div>
            )}

            <div className="space-y-4">
              {/* Model Field */}
              <div>
                <label htmlFor="model" className="floating-label">
                  Modelo do Equipamento *
                </label>
                <div className="relative">
                  <input
                    ref={modelInputRef}
                    type="text"
                    id="model"
                    name="model"
                    value={formData.model}
                    onChange={handleChange}
                    required
                    className="input-field pt-5"
                    placeholder=" "
                  />
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                    <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Serial Field */}
              <div>
                <label htmlFor="serial" className="floating-label">
                  Número de Serial *
                </label>
                <div className="relative">
                  <input
                    type="text"
                    id="serial"
                    name="serial"
                    value={formData.serial}
                    onChange={handleChange}
                    required
                    className="input-field pt-5 font-mono"
                    placeholder=" "
                  />
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                    <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Status and Condition Row */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="status" className="floating-label">
                    Status
                  </label>
                  <div className="relative">
                    <select
                      id="status"
                      name="status"
                      value={formData.status}
                      onChange={handleChange}
                      className="input-field pt-5 appearance-none cursor-pointer"
                    >
                      <option value="available">🟢 Disponível</option>
                      <option value="in_use">🔵 Em Uso</option>
                      <option value="maintenance">🟠 Manutenção</option>
                    </select>
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                      <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                </div>

                <div>
                  <label htmlFor="condition" className="floating-label">
                    Condição
                  </label>
                  <div className="relative">
                    <select
                      id="condition"
                      name="condition"
                      value={formData.condition}
                      onChange={handleChange}
                      className="input-field pt-5 appearance-none cursor-pointer"
                    >
                      <option value="new">🔘 Novo</option>
                      <option value="used">🔸 Usado</option>
                      <option value="damaged">🔴 Danificado</option>
                    </select>
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                      <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>

              {/* Assigned To Field */}
              {formData.status === 'in_use' && (
                <div>
                  <label htmlFor="assigned_to" className="floating-label">
                    Atribuído a
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      id="assigned_to"
                      name="assigned_to"
                      value={formData.assigned_to}
                      onChange={handleChange}
                      className="input-field pt-5"
                      placeholder="Nome do colaborador"
                    />
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                      <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="flex gap-3 pt-4 border-t border-gray-100">
              <button
                type="button"
                onClick={onClose}
                className="btn-secondary flex-1"
                disabled={loading}
              >
                Cancelar
              </button>
              <button
                type="submit"
                disabled={loading}
                className="btn-primary flex-1 relative overflow-hidden"
              >
                {loading ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    <span>Salvando...</span>
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Cadastrar Ativo</span>
                  </div>
                )}
                {loading && (
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-blue-700 opacity-90"></div>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
