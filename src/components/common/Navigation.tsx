import { Link, NavLink } from 'react-router-dom'
import { useState } from 'react'
import { useWishlistStore } from '@/stores/wishlistStore'
import { useAuthStore } from '@/stores/authStore'
import Logo from '@/components/common/Logo'

export default function Navigation() {
  const [open, setOpen] = useState(false)
  const closeMenu = () => setOpen(false)
  const wishlistItems = useWishlistStore(s => s.items)
  const wishCount = wishlistItems.size
  const { isAuthenticated } = useAuthStore()
  return (
    <header className="bg-gradient-leaf text-white mb-4">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          <div className="md:flex md:items-center md:gap-12">
            <Link className="flex items-center gap-2 text-white" to="/" onClick={closeMenu}>
              <Logo size={36} />
              <span className="font-bold">Full Manguito</span>
            </Link>
          </div>

        <div className="hidden md:block">
          <nav aria-label="Global">
            <ul className="flex items-center gap-6 text-sm">
                <li>
                  <NavLink className={({isActive}) => `transition ${isActive ? 'text-white' : 'text-white/90 hover:text-white/75'}`} to="/" onClick={closeMenu}>Inicio</NavLink>
                </li>
                <li>
                  <NavLink className={({isActive}) => `transition ${isActive ? 'text-white' : 'text-white/90 hover:text-white/75'}`} to="/shop" onClick={closeMenu}>Tienda</NavLink>
                </li>
                <li>
                  <NavLink className={({isActive}) => `transition ${isActive ? 'text-white' : 'text-white/90 hover:text-white/75'}`} to="/#gallery" onClick={closeMenu}>Galería</NavLink>
                </li>
              <li>
                <NavLink className={({isActive}) => `transition ${isActive ? 'text-white' : 'text-white/90 hover:text-white/75'}`} to="/contact" onClick={closeMenu}>Contacto</NavLink>
              </li>
              {isAuthenticated && (
                <li>
                  <NavLink className={({isActive}) => `transition ${isActive ? 'text-white' : 'text-white/90 hover:text-white/75'}`} to="/favorites" onClick={closeMenu}>
                    <span className="inline-flex items-center gap-1">
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                      </svg>
                      Favoritos
                      {wishCount > 0 && (
                        <span className="ml-2 inline-flex items-center justify-center rounded-full bg-white/20 text-white text-xs" style={{ minWidth: 18, height: 18, padding: '0 6px' }}>{wishCount}</span>
                      )}
                    </span>
                  </NavLink>
                </li>
              )}
            </ul>
          </nav>
        </div>

          <div className="flex items-center gap-4">
            <div className="sm:flex sm:gap-4 items-center">
              <Link className="rounded-md btn-mango px-5 py-2.5 text-sm font-medium shadow-sm self-center" to="/login" onClick={closeMenu}>Login</Link>
              <div className="hidden sm:flex">
                <Link className="rounded-md bg-white px-5 py-2.5 text-sm font-medium text-[var(--bs-dark)] hover:brightness-110 self-center" to="/register" onClick={closeMenu}>Register</Link>
              </div>
            </div>

            <div className="block md:hidden self-center">
              <button className="rounded-sm bg-white/10 p-2 text-white transition hover:text-white/80" onClick={() => setOpen((v) => !v)} aria-label="Abrir menú">
                <svg xmlns="http://www.w3.org/2000/svg" className="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16"></path>
                </svg>
              </button>
            </div>
          </div>
        </div>

        {open && (
          <div className="md:hidden border-t border-white/20 pt-4 pb-2">
            <nav aria-label="Mobile">
              <ul className="grid gap-3 text-sm">
                <li><NavLink to="/" onClick={closeMenu} className="px-2 py-1 rounded text-white hover:bg-white/10">Inicio</NavLink></li>
              <li><NavLink to="/#gallery" onClick={closeMenu} className="px-2 py-1 rounded text-white hover:bg-white/10">Galería</NavLink></li>
              <li><NavLink to="/contact" onClick={closeMenu} className="px-2 py-1 rounded text-white hover:bg-white/10">Contacto</NavLink></li>
              {isAuthenticated && (
                <li>
                  <NavLink to="/favorites" onClick={closeMenu} className="px-2 py-1 rounded text-white hover:bg-white/10">
                    Favoritos
                    {wishCount > 0 && (
                      <span className="ms-2 inline-flex items-center justify-center rounded-full bg-white/20 text-white text-xs" style={{ minWidth: 18, height: 18, padding: '0 6px' }}>{wishCount}</span>
                    )}
                  </NavLink>
                </li>
              )}
            </ul>
          </nav>
        </div>
        )}
      </div>
    </header>
  )
}
