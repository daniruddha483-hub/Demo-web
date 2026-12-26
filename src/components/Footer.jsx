import { Link } from 'react-router-dom'
import links from './links'

export default function Footer() {
  return (
    <footer className="dark">
      <div><p className="logo">Oak & Grain</p><p>Custom furniture, doors, cabinets and interior woodwork.</p></div>
      <div>{links.map(([to, label]) => <Link key={to} to={to}>{label}</Link>)}</div>
      <div><p>+91 00000 12345</p><p>hello@oakandgrain.example</p><p>Plot 14, Timber Market Road (demo address)</p></div>
      <small>© {new Date().getFullYear()} Oak & Grain. Fictional company for demonstration.</small>
    </footer>
  )
}
