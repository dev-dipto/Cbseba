import { Link } from 'react-router-dom'

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/shop', label: 'Shop' },
  { to: '/fashion', label: 'Fashion' },
  { to: '/beauty', label: 'Beauty' },
  { to: '/electronics', label: 'Electronics' },
  { to: '/chocolate', label: 'Chocolate' },
  { to: '/wholesale', label: 'Wholesale' },
]

export default function Header() {
  return (
    <header className="border-b border-brand-dark/10 bg-white">
      <div className="container mx-auto flex items-center justify-between px-4 py-4">
        <Link to="/" className="font-serif text-xl tracking-wide text-brand-dark">
          CBSEBA
        </Link>

        <nav className="hidden gap-6 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="text-sm text-gray-700 transition-colors hover:text-brand-dark"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4 text-sm">
          <Link to="/login" className="hover:text-brand-dark">Login</Link>
          <Link to="/cart" className="hover:text-brand-dark">Cart</Link>
        </div>
      </div>
    </header>
  )
}
