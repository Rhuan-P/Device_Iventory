import { useState, useEffect, useMemo, useCallback } from 'react'
import { supabase, type Asset } from '../lib/supabase'

// Mock data for demo purposes
const mockAssets: Asset[] = [
  {
    id: '1',
    model: 'Dell Latitude 5420',
    serial: 'DL5420-2023-001',
    assigned_to: 'João Silva',
    status: 'in_use',
    condition: 'used',
    created_at: '2024-01-15T10:30:00Z',
    updated_at: '2024-01-15T10:30:00Z'
  },
  {
    id: '2',
    model: 'MacBook Pro 14"',
    serial: 'MBP14-2023-042',
    assigned_to: null,
    status: 'available',
    condition: 'new',
    created_at: '2024-01-20T14:15:00Z',
    updated_at: '2024-01-20T14:15:00Z'
  },
  {
    id: '3',
    model: 'ThinkPad X1 Carbon',
    serial: 'TPX1-2022-789',
    assigned_to: 'Maria Santos',
    status: 'maintenance',
    condition: 'damaged',
    created_at: '2024-01-10T09:00:00Z',
    updated_at: '2024-01-25T16:45:00Z'
  }
]

export function useAssets() {
  const [assets, setAssets] = useState<Asset[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [isDemo, setIsDemo] = useState(false)

  // Memoized dashboard metrics
  const metrics = useMemo(() => {
    const total = assets.length
    const available = assets.filter(a => a.status === 'available').length
    const inUse = assets.filter(a => a.status === 'in_use').length
    const maintenance = assets.filter(a => a.status === 'maintenance').length
    const damaged = assets.filter(a => a.condition === 'damaged').length

    return {
      total,
      available,
      inUse,
      maintenance,
      damaged
    }
  }, [assets])

  // Fetch assets
  const fetchAssets = useCallback(async () => {
    try {
      setLoading(true)
      
      // Check if using demo credentials
      if (!import.meta.env.VITE_SUPABASE_URL || import.meta.env.VITE_SUPABASE_URL === 'https://demo.supabase.co') {
        setIsDemo(true)
        setAssets(mockAssets)
        setError('Usando dados de demonstração. Configure suas credenciais do Supabase no arquivo .env para usar dados reais.')
        return
      }

      const { data, error } = await supabase
        .from('assets')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) throw error
      setAssets(data || [])
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch assets')
    } finally {
      setLoading(false)
    }
  }, [])

  // Add asset with optimistic update
  const addAsset = useCallback(async (asset: Omit<Asset, 'id' | 'created_at' | 'updated_at'>) => {
    if (isDemo) {
      const newAsset: Asset = {
        ...asset,
        id: Date.now().toString(),
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      }
      setAssets(prev => [newAsset, ...prev])
      return
    }

    const optimisticAsset: Asset = {
      ...asset,
      id: crypto.randomUUID(),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    }

    // Optimistic update
    setAssets(prev => [optimisticAsset, ...prev])

    try {
      const { data, error } = await supabase
        .from('assets')
        .insert([asset])
        .select()
        .single()

      if (error) throw error

      // Replace optimistic with real data
      setAssets(prev => prev.map(a => a.id === optimisticAsset.id ? data : a))
    } catch (err) {
      // Rollback on error
      setAssets(prev => prev.filter(a => a.id !== optimisticAsset.id))
      throw err
    }
  }, [isDemo])

  // Update asset with optimistic update
  const updateAsset = useCallback(async (id: string, updates: Partial<Asset>) => {
    const originalAsset = assets.find(a => a.id === id)
    if (!originalAsset) return

    if (isDemo) {
      setAssets(prev => prev.map(a => 
        a.id === id ? { ...a, ...updates, updated_at: new Date().toISOString() } : a
      ))
      return
    }

    // Optimistic update
    setAssets(prev => prev.map(a => 
      a.id === id ? { ...a, ...updates, updated_at: new Date().toISOString() } : a
    ))

    try {
      const { data, error } = await supabase
        .from('assets')
        .update(updates)
        .eq('id', id)
        .select()
        .single()

      if (error) throw error

      // Update with real data
      setAssets(prev => prev.map(a => a.id === id ? data : a))
    } catch (err) {
      // Rollback on error
      setAssets(prev => prev.map(a => a.id === id ? originalAsset : a))
      throw err
    }
  }, [assets, isDemo])

  // Delete asset with optimistic update
  const deleteAsset = useCallback(async (id: string) => {
    const originalAsset = assets.find(a => a.id === id)
    if (!originalAsset) return

    if (isDemo) {
      setAssets(prev => prev.filter(a => a.id !== id))
      return
    }

    // Optimistic update
    setAssets(prev => prev.filter(a => a.id !== id))

    try {
      const { error } = await supabase
        .from('assets')
        .delete()
        .eq('id', id)

      if (error) throw error
    } catch (err) {
      // Rollback on error
      setAssets(prev => [...prev, originalAsset])
      throw err
    }
  }, [assets, isDemo])

  useEffect(() => {
    fetchAssets()
  }, [fetchAssets])

  return {
    assets,
    loading,
    error,
    metrics,
    isDemo,
    refetch: fetchAssets,
    addAsset,
    updateAsset,
    deleteAsset
  }
}
