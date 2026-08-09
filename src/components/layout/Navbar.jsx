import { Link, NavLink } from 'react-router-dom'
import Container from '../ui/Container.jsx'
import IconButton from '../ui/IconButton.jsx'
import SearchBar from './SearchBar.jsx'
import { HeartIcon, UserIcon, BagIcon, SearchIcon, CloseIcon } from '../ui/Icons.jsx'
import { primaryNavLinks } from '../../data/navLinks.js'

/**
 * Desktop-only navigation (hidden below `md`). Two tiers:
 * 1. Logo + search + account/wishlist/cart icons
 * 2. Full primary nav link row
 */
export default function Navbar({ searchOpen, onToggleSearch, cartCount = 0, wishlistCount = 0 }) {
  return (
    <div className="hidden border-b border-brand-border bg-white md:block">
      <Container className="flex items-center justify-between gap-8 py-4">
        <Link to="/" className="shrink-0 font-display text-2xl font-medium tracking-wide text-brand-forest">
          CBSEBA
        </Link>

        <div className="flex flex-1 justify-center px-8">
          {searchOpen ? (
            <SearchBar autoFocus className="max-w-xl" />
          ) : (
            <span className="text-sm text-brand-muted">
              Bangladesh's home for fashion, beauty, electronics &amp; chocolate
            </span>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-1">
          <IconButton label={searchOpen ? 'Close search' : 'Search'} onClick={onToggleSearch}>
            {searchOpen ? <CloseIcon className="h-5 w-5" /> : <SearchIcon className="h-5 w-5" />}
          </IconButton>
          <IconButton as={Link} to="/account?tab=wishlist" label="Wishlist" badge={wishlistCount || null}>
            <HeartIcon className="h-5 w-5" />
          </IconButton>
          <IconButton as={Link} to="/account" label="Account">
            <UserIcon className="h-5 w-5" />
          </IconButton>
          <IconButton as={Link} to="/cart" label="Cart" badge={cartCount || null}>
            <BagIcon className="h-5 w-5" />
          </IconButton>
        </div>
      </Container>

      <Container>
        <nav className="flex flex-wrap items-center justify-center gap-x-7 gap-y-2 py-3">
          {primaryNavLinks.map((link) => (
            <NavLink
              key={link.label}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `relative py-1 text-xs font-semibold uppercase tracking-wide text-brand-charcoal
                transition-colors after:absolute after:-bottom-[13px] after:left-0 after:h-[2px]
                after:w-full after:origin-left after:scale-x-0 after:bg-brand-gold
                after:transition-transform after:duration-200 hover:text-brand-forest
                hover:after:scale-x-100 ${isActive ? 'text-brand-forest after:scale-x-100' : ''}`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </Container>
    </div>
  )
}
