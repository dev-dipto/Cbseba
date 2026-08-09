import { Link } from 'react-router-dom'
import Container from '../ui/Container.jsx'
import IconButton from '../ui/IconButton.jsx'
import { SearchIcon, HeartIcon, BagIcon, UserIcon, MenuIcon } from '../ui/Icons.jsx'

/**
 * Mobile-only top bar (hidden from `md` up).
 * Order per spec: Hamburger, Logo, Search, Wishlist, Cart, Account.
 */
export default function MobileTopBar({ onOpenMenu, onOpenSearch, cartCount = 0, wishlistCount = 0 }) {
  return (
    <div className="border-b border-brand-border bg-white md:hidden">
      <Container className="flex items-center justify-between gap-1 py-3">
        <IconButton label="Open menu" onClick={onOpenMenu} className="-ml-2">
          <MenuIcon className="h-5 w-5" />
        </IconButton>

        <Link to="/" className="font-display text-lg font-medium tracking-wide text-brand-forest">
          CBSEBA
        </Link>

        <div className="flex items-center">
          <IconButton label="Search" onClick={onOpenSearch}>
            <SearchIcon className="h-5 w-5" />
          </IconButton>
          <IconButton as={Link} to="/account?tab=wishlist" label="Wishlist" badge={wishlistCount || null}>
            <HeartIcon className="h-5 w-5" />
          </IconButton>
          <IconButton as={Link} to="/cart" label="Cart" badge={cartCount || null}>
            <BagIcon className="h-5 w-5" />
          </IconButton>
          <IconButton as={Link} to="/account" label="Account" className="-mr-2">
            <UserIcon className="h-5 w-5" />
          </IconButton>
        </div>
      </Container>
    </div>
  )
}
