import { useEffect } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { CloseIcon, UserIcon, HeartIcon, BagIcon } from '../ui/Icons.jsx'
import SearchBar from './SearchBar.jsx'
import { primaryNavLinks } from '../../data/navLinks.js'

/**
 * Full-screen slide-in mobile menu. Controlled by `open` from Header.
 */
export default function MobileMenu({ open, onClose }) {
  // Lock body scroll while the menu is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <div
      className={`fixed inset-0 z-50 md:hidden ${open ? 'pointer-events-auto' : 'pointer-events-none'}`}
      aria-hidden={!open}
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        className={`absolute inset-0 bg-brand-charcoal/40 transition-opacity duration-300
          ${open ? 'opacity-100' : 'opacity-0'}`}
      />

      {/* Panel */}
      <div
        className={`absolute inset-y-0 left-0 flex w-[85%] max-w-sm flex-col bg-white shadow-lifted
          transition-transform duration-300 ${open ? 'translate-x-0' : '-translate-x-full'}`}
      >
        <div className="flex items-center justify-between border-b border-brand-border px-5 py-4">
          <span className="font-display text-lg font-medium text-brand-forest">CBSEBA</span>
          <button
            type="button"
            aria-label="Close menu"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-brand-forest/5"
          >
            <CloseIcon className="h-5 w-5 text-brand-charcoal" />
          </button>
        </div>

        <div className="border-b border-brand-border px-5 py-4">
          <SearchBar />
        </div>

        <nav className="flex flex-1 flex-col overflow-y-auto px-2 py-2">
          {primaryNavLinks.map((link) => (
            <NavLink
              key={link.label}
              to={link.to}
              end={link.to === '/'}
              onClick={onClose}
              className={({ isActive }) =>
                `rounded px-3 py-3 text-sm font-medium text-brand-charcoal transition-colors
                hover:bg-brand-forest/5 hover:text-brand-forest ${isActive ? 'text-brand-forest' : ''}`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center justify-around border-t border-brand-border px-5 py-4">
          <Link to="/account" onClick={onClose} className="flex flex-col items-center gap-1 text-xs text-brand-charcoal">
            <UserIcon className="h-5 w-5" />
            Account
          </Link>
          <Link to="/account?tab=wishlist" onClick={onClose} className="flex flex-col items-center gap-1 text-xs text-brand-charcoal">
            <HeartIcon className="h-5 w-5" />
            Wishlist
          </Link>
          <Link to="/cart" onClick={onClose} className="flex flex-col items-center gap-1 text-xs text-brand-charcoal">
            <BagIcon className="h-5 w-5" />
            Cart
          </Link>
        </div>
      </div>
    </div>
  )
}
