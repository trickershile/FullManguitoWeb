import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://thwhvkjjqktkjlzuppdx.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRod2h2a2pqcWt0a2psenVwcGR4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ3MTQ4MjksImV4cCI6MjA4MDI5MDgyOX0._g3x0n28BmtgbxJgF7s-pV66ZrIq_RAlxHiiezENcgc'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Tipos de datos
export interface User {
  id: string
  email: string
  name: string
  role: 'admin' | 'manager' | 'viewer'
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface Order {
  id: string
  user_id: string
  order_number: string
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
  total_amount: number
  customer_info: CustomerInfo
  order_date: string
  updated_at: string
}

export interface CustomerInfo {
  name?: string
  email?: string
  phone?: string
  address?: string
}

export interface Product {
  id: string
  name: string
  description: string
  category: string
  price: number
  stock: number
  image_url?: string
  is_active: boolean
  created_by: string
  created_at: string
  updated_at: string
  sale_price?: number
  is_offer?: boolean
  previous_price?: number
  is_featured?: boolean
}

export interface OrderItem {
  id: string
  order_id: string
  product_id: string | null
  quantity: number
  unit_price: number
  subtotal: number
}

// Storage helpers
export async function ensureProductImagesBucket() {
  try {
    const bucketId = 'product-images'
    const { data: bucket } = await supabase.storage.getBucket(bucketId)
    if (!bucket) {
      await supabase.storage.createBucket(bucketId, { public: true })
    }
  } catch (e) {
    // noop: on some environments, permissions may restrict this call
    console.warn('ensureProductImagesBucket warning:', (e as Error).message)
  }
}

export function storagePathFromPublicUrl(publicUrl: string, bucket = 'product-images') {
  // Public URL format: https://<project>.supabase.co/storage/v1/object/public/<bucket>/<path>
  const marker = `/storage/v1/object/public/${bucket}/`
  const idx = publicUrl.indexOf(marker)
  if (idx === -1) return ''
  return publicUrl.substring(idx + marker.length)
}

export function isUuid(val: string | null | undefined) {
  if (!val) return false
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(val)
}
