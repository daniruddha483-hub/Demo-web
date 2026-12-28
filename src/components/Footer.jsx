import { Link } from 'react-router-dom'
import links from './links'

export default function Footer() {
  return (
    <footer className="dark">
      <div><p className="logo">Oak & Grain</p><p>Furniture and interior manufacturing.</p></div>
      <div>{links.map(([to, label]) => <Link key={to} to={to}>{label}</Link>)}</div>
      <div><p>+91 00000 12345</p><p>hello@oakandgrain.example</p><p>Yeyyadi, Mangalore</p></div>
      <small>© {new Date().getFullYear()} Oak & Grain. Demo website.</small>
    </footer>
  )
}
