import { useState } from 'react'
import Container from '../ui/Container.jsx'
import AnnouncementBar from './AnnouncementBar.jsx'
import Navbar from './Navbar.jsx'
import MobileTopBar from './MobileTopBar.jsx'
import MobileMenu from './MobileMenu.jsx'
import SearchBar from './SearchBar.jsx'

/**
 * Top-level site Header. Composes the announcement bar, desktop navbar
 * (with its own inline search toggle) and the mobile top bar + slide-in menu.
 *
 * Cart/wishlist counts default to 0 — real values will come from
 * CartContext/WishlistContext in a later step.
 */
export default function Header({ cartCount = 0, wishlistCount = 0 }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [desktopSearchOpen, setDesktopSearchOpen] = useState(false)
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40">
      <AnnouncementBar />

      <Navbar
        searchOpen={desktopSearchOpen}
        onToggleSearch={() => setDesktopSearchOpen((v) => !v)}
        cartCount={cartCount}
        wishlistCount={wishlistCount}
      />

      <MobileTopBar
        onOpenMenu={() => setMobileMenuOpen(true)}
        onOpenSearch={() => setMobileSearchOpen((v) => !v)}
        cartCount={cartCount}
        wishlistCount={wishlistCount}
      />

      {mobileSearchOpen && (
        <div className="border-b border-brand-border bg-white px-4 py-3 md:hidden">
          <Container className="px-0">
            <SearchBar autoFocus />
          </Container>
        </div>
      )}

      <MobileMenu open={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />
    </header>
  )
}
