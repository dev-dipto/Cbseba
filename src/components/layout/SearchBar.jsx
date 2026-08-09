import { useState } from 'react'
import { SearchIcon } from '../ui/Icons.jsx'

/**
 * Reusable search bar. Purely presentational for F2 — no real search logic yet.
 * autoFocus: focuses input when it mounts (e.g. when a search overlay opens)
 */
export default function SearchBar({ className = '', autoFocus = false, onSubmit }) {
  const [query, setQuery] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    onSubmit?.(query)
  }

  return (
    <form onSubmit={handleSubmit} className={`flex w-full items-center ${className}`} role="search">
      <div className="flex w-full items-center gap-2 rounded-full border border-brand-border
        bg-white px-4 py-2.5 focus-within:border-brand-forest">
        <SearchIcon className="h-4 w-4 shrink-0 text-brand-muted" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          autoFocus={autoFocus}
          placeholder="Search products, brands and categories"
          aria-label="Search"
          className="w-full bg-transparent text-sm text-brand-text placeholder:text-brand-muted focus:outline-none"
        />
      </div>
    </form>
  )
}
