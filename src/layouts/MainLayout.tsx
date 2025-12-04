import Navigation from '@/components/common/Navigation'
import Footer from '@/components/common/Footer'
import FloatingCart from '@/components/cart/FloatingCart'
import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

type Props = {
  children: React.ReactNode
}

export default function MainLayout({ children }: Props) {
  const location = useLocation()
  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '')
      const el = document.getElementById(id)
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [location])
  return (
    <div className="min-vh-100 d-flex flex-column">
      <Navigation />
      <main className="flex-grow-1">{children}</main>
      <Footer />
      <FloatingCart />
    </div>
  )
}
