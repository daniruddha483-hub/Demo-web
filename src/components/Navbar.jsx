import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import links from './links'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="nav">
      <Link to="/" className="logo" onClick={() => setOpen(false)}>Oak & Grain</Link>
      <button className="menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
      <nav className={open ? 'open' : ''}>
        {links.map(([to, label]) => <NavLink key={to} to={to} end onClick={() => setOpen(false)}>{label}</NavLink>)}
      </nav>
    </header>
  )
}
